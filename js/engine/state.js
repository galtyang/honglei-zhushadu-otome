/**
 * 乙女版全局状态、角色成长、客栈倒计升级、行囊与安全本地多槽位存档引擎
 */

import { CHARACTER_TEMPLATES, GALLERY_ITEMS } from '../data/characters.js';
import { ITEMS } from '../data/items.js';

const SAVE_PREFIX = 'honglei_otome_slot_';
const GALLERY_KEY = 'honglei_otome_gallery_v1';

export const MAX_SAVE_SLOTS = 6;
const SHICHEN_LIST = ['辰时', '午时', '申时', '酉时', '戌时'];
const memoryStorage = new Map();

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return memoryStorage.get(key) ?? null;
  }
}

function safeStorageSet(key, val) {
  memoryStorage.set(key, val);
  try {
    localStorage.setItem(key, val);
  } catch { /* 受限环境自动降级到内存存储 */ }
}

function createUnit(tpl) {
  return {
    id: tpl.id,
    level: tpl.level,
    expToNext: tpl.expBase,
    hp: tpl.stats.maxHp,
    mp: tpl.stats.maxMp,
    baseStats: { ...tpl.stats },
    row: tpl.defaultRow,
    weapon: null,
    armor: null,
    skills: [...tpl.skills],
    mpPenaltyTotal: 0
  };
}

export function createInitialState() {
  const units = {};
  Object.values(CHARACTER_TEMPLATES).forEach(tpl => {
    units[tpl.id] = createUnit(tpl);
  });

  return {
    chapter: 0,
    day: 1,
    timeIndex: 0,
    gold: 360,
    partyIds: ['jinli', 'chiyang', 'qingzhou', 'suheng'],
    units,
    affinity: {
      chiyang: 12,
      qingzhou: 12,
      suheng: 10,
      xuanlan: 6,
      shuangren: 5
    },
    inventory: {
      con_herb_pill: 3,
      con_spirit_tea: 2,
      tal_fire: 2
    },
    completedQuests: [],
    flags: {},
    visitCounts: {
      chiyang: 0,
      qingzhou: 0,
      suheng: 0,
      xuanlan: 0,
      shuangren: 0
    },
    dialogueLog: []
  };
}

export function getComputedStats(state, unitId) {
  const u = state.units[unitId];
  const w = u.weapon ? ITEMS[u.weapon] : null;
  const a = u.armor ? ITEMS[u.armor] : null;

  const maxHp = u.baseStats.maxHp + (a?.maxHp || 0);
  const maxMp = Math.max(10, u.baseStats.maxMp - (u.mpPenaltyTotal || 0));
  const atk = u.baseStats.atk + (w?.atk || 0);
  const mag = u.baseStats.mag + (w?.mag || 0) + (a?.mag || 0);
  const def = u.baseStats.def + (a?.def || 0);
  const spd = u.baseStats.spd + (w?.spd || 0);

  return { maxHp, maxMp, atk, mag, def, spd };
}

export function clampVitals(state, unitId) {
  const u = state.units[unitId];
  const st = getComputedStats(state, unitId);
  u.hp = Math.max(0, Math.min(st.maxHp, u.hp));
  u.mp = Math.max(0, Math.min(st.maxMp, u.mp));
}

export function advanceTime(state) {
  state.timeIndex++;
  if (state.timeIndex >= SHICHEN_LIST.length) {
    state.timeIndex = 0;
    state.day++;
  }
}

export function getTimeLabel(state) {
  return `第 ${state.day} 日 · ${SHICHEN_LIST[state.timeIndex % SHICHEN_LIST.length]}`;
}

export function getReadyToLevelUpUnits(state) {
  return state.partyIds.filter(id => state.units[id].expToNext <= 0);
}

export function restAtInn(state) {
  const leveledUp = [];
  state.partyIds.forEach(id => {
    const u = state.units[id];
    const tpl = CHARACTER_TEMPLATES[id];
    if (u.expToNext <= 0) {
      u.level += 1;
      u.baseStats.maxHp += tpl.growth.maxHp;
      u.baseStats.maxMp += tpl.growth.maxMp;
      u.baseStats.atk += tpl.growth.atk;
      u.baseStats.mag += tpl.growth.mag;
      u.baseStats.def += tpl.growth.def;
      u.baseStats.spd += tpl.growth.spd;
      u.expToNext = Math.round(tpl.expBase + (u.level - 1) * 42);
      leveledUp.push({ id, name: tpl.name, newLevel: u.level });
    }
    const st = getComputedStats(state, id);
    u.hp = st.maxHp;
    u.mp = st.maxMp;
  });

  state.day += 1;
  state.timeIndex = 0;
  return leveledUp;
}

export function applyBattleExp(state, expGained) {
  const newlyReady = [];
  state.partyIds.forEach(id => {
    const u = state.units[id];
    if (u.expToNext > 0) {
      u.expToNext = Math.max(0, u.expToNext - expGained);
      if (u.expToNext === 0) {
        newlyReady.push(CHARACTER_TEMPLATES[id].name);
      }
    }
  });
  return newlyReady;
}

export function toggleUnitRow(state, unitId) {
  const u = state.units[unitId];
  const targetRow = u.row === 'front' ? 'back' : 'front';
  const countInTarget = state.partyIds.filter(id => state.units[id].row === targetRow).length;
  if (countInTarget >= 3) {
    return { ok: false, msg: `${targetRow === 'front' ? '前排' : '后排'}已满 3 人，请先将另一位同伴调换位置。` };
  }
  u.row = targetRow;
  return { ok: true, row: targetRow };
}

export function addItem(state, itemId, count = 1) {
  state.inventory[itemId] = (state.inventory[itemId] || 0) + count;
  if (state.inventory[itemId] <= 0) delete state.inventory[itemId];
}

export function equipItem(state, unitId, itemId) {
  const item = ITEMS[itemId];
  if (!item || !state.inventory[itemId]) return false;
  const u = state.units[unitId];
  const slot = item.category === 'weapon' ? 'weapon' : item.category === 'armor' ? 'armor' : null;
  if (!slot) return false;

  if (u[slot]) addItem(state, u[slot], 1);
  u[slot] = itemId;
  addItem(state, itemId, -1);
  clampVitals(state, unitId);
  return true;
}

export function learnBook(state, unitId, itemId) {
  const item = ITEMS[itemId];
  if (!item || item.category !== 'book' || !state.inventory[itemId]) {
    return { ok: false, msg: '行囊中未找到该秘籍。' };
  }
  const u = state.units[unitId];
  if (u.skills.includes(item.skillId)) {
    return { ok: false, msg: `${CHARACTER_TEMPLATES[unitId].name}早已习得此法术！` };
  }
  u.skills.push(item.skillId);
  u.mpPenaltyTotal = (u.mpPenaltyTotal || 0) + item.mpPenalty;
  addItem(state, itemId, -1);
  clampVitals(state, unitId);
  return {
    ok: true,
    msg: `${CHARACTER_TEMPLATES[unitId].name}成功研习${item.name}！（最大真气降低 ${item.mpPenalty} 点）`
  };
}

export function giveGift(state, targetId, itemId) {
  const item = ITEMS[itemId];
  const tpl = CHARACTER_TEMPLATES[targetId];
  if (!item || item.category !== 'gift' || !state.inventory[itemId] || !tpl?.isTarget) {
    return { ok: false, msg: '无法赠送该物品。' };
  }
  const isFav = tpl.favoriteGift === itemId;
  const delta = item.affinity + (isFav ? item.favoriteBonus : 0);
  state.affinity[targetId] = Math.max(0, Math.min(100, (state.affinity[targetId] || 0) + delta));
  addItem(state, itemId, -1);
  return {
    ok: true,
    delta,
    isFav,
    msg: isFav
      ? `${tpl.name}惊喜动容地收下【${item.name}】！好感度大幅提升 +${delta} ♥`
      : `${tpl.name}含笑收下【${item.name}】，好感度提升 +${delta} ♥`
  };
}

export function changeAffinity(state, targetId, delta) {
  if (!(targetId in state.affinity)) return;
  state.affinity[targetId] = Math.max(0, Math.min(100, state.affinity[targetId] + delta));
}

export function recruitMember(state, unitId) {
  if (state.partyIds.includes(unitId)) return;
  const u = state.units[unitId];
  const prefRow = u.row;
  const prefCount = state.partyIds.filter(id => state.units[id].row === prefRow).length;
  if (prefCount >= 3) {
    u.row = prefRow === 'front' ? 'back' : 'front';
  }
  state.partyIds.push(unitId);
}

export function getUnlockedGallery() {
  const defaults = GALLERY_ITEMS.filter(g => g.defaultUnlocked).map(g => g.id);
  try {
    const raw = safeStorageGet(GALLERY_KEY);
    if (!raw) return defaults;
    const arr = JSON.parse(raw);
    return Array.from(new Set([...defaults, ...arr]));
  } catch {
    return defaults;
  }
}

export function unlockGalleryItem(cgId) {
  if (!cgId) return;
  const set = new Set(getUnlockedGallery());
  if (!set.has(cgId)) {
    set.add(cgId);
    safeStorageSet(GALLERY_KEY, JSON.stringify([...set]));
  }
}

export function saveGameToSlot(state, slotIdx) {
  const best = Object.entries(state.affinity).sort((a, b) => b[1] - a[1])[0];
  const payload = {
    savedAt: new Date().toLocaleString('zh-CN', { hour12: false }),
    chapter: state.chapter,
    day: state.day,
    gold: state.gold,
    topTarget: best ? `${CHARACTER_TEMPLATES[best[0]].name}(${best[1]})` : '',
    state: JSON.parse(JSON.stringify(state))
  };
  safeStorageSet(SAVE_PREFIX + slotIdx, JSON.stringify(payload));
  return payload;
}

export function loadGameFromSlot(slotIdx) {
  const raw = safeStorageGet(SAVE_PREFIX + slotIdx);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function listSaveSlots() {
  const res = [];
  for (let i = 1; i <= MAX_SAVE_SLOTS; i++) {
    res.push({ slot: i, meta: loadGameFromSlot(i) });
  }
  return res;
}

export function hasAnySave() {
  return listSaveSlots().some(s => s.meta !== null);
}
