/**
 * 商业级回合制五行相生连击战斗引擎
 * 特性：高清厚涂敌方立绘、60fps Canvas 五行粒子/剑气 VFX、突进打击动效、
 * 书法风连击铭文、连击震屏与终结防连点保护
 */

import { CHARACTER_TEMPLATES, ELEMENTS, SKILLS, COMBO_MULTIPLIERS } from '../data/characters.js';
import { ENEMY_TEMPLATES } from '../data/quests.js';
import { ITEMS } from '../data/items.js';
import { getComputedStats, addItem, applyBattleExp } from './state.js';
import { BattleVfx } from './vfx.js';
import { audio } from './audio.js';

const CN_NUM = { 2: '二', 3: '三', 4: '四', 5: '五' };

export class BattleEngine {
  constructor(callbacks) {
    this.cb = callbacks;
    this.onFinish = null;
    this.round = 1;
    this.enemies = [];
    this.turnQueue = [];
    this.turnCursor = 0;
    this.selectedEnemyIdx = 0;
    this.comboState = null;
    this.defendingIds = new Set();
    this.pendingFx = [];
    this.busy = false;
    this.ended = false;
    this.vfx = new BattleVfx('battle-vfx-canvas');

    this.els = {
      screen: document.getElementById('screen-battle'),
      arena: document.getElementById('battle-arena'),
      bg: document.getElementById('battle-bg'),
      title: document.getElementById('battle-title'),
      round: document.getElementById('battle-round'),
      timeline: document.getElementById('battle-timeline'),
      comboBanner: document.getElementById('combo-banner'),
      comboCount: document.getElementById('combo-count'),
      comboDesc: document.getElementById('combo-desc'),
      frontRow: document.getElementById('battle-front-row'),
      backRow: document.getElementById('battle-back-row'),
      enemySlots: document.getElementById('battle-enemies'),
      actorName: document.getElementById('battle-actor-name'),
      actorRole: document.getElementById('battle-actor-role'),
      actorHint: document.getElementById('battle-actor-hint'),
      cmdButtons: document.getElementById('battle-cmd-buttons'),
      subDrawer: document.getElementById('battle-sub-drawer'),
      log: document.getElementById('battle-log')
    };
  }

  startBattle(quest, onFinish) {
    this.onFinish = onFinish;
    this.round = 1;
    this.comboState = null;
    this.defendingIds.clear();
    this.pendingFx = [];
    this.busy = false;
    this.ended = false;

    this.els.bg.style.backgroundImage = `url('${quest.bg || 'assets/images/bg_pier_night.jpg'}')`;
    this.els.title.textContent = quest.title;
    this.els.log.innerHTML = '';
    this.hideComboBanner();

    this.enemies = quest.enemies.map((eid, idx) => {
      const tpl = ENEMY_TEMPLATES[eid];
      return { uid: `enemy_${idx}`, idx, ...tpl, hp: tpl.maxHp };
    });
    this.selectedEnemyIdx = 0;

    this.log('⚔ 遭遇强敌！按【木(青舟)→火(赤阳)→土(锦璃)→金(素衡)→水(玄澜)→木】连续集火同一目标，可触发最高五连击！', 'combo-log');
    this.startRound();
  }

  startRound() {
    if (this.ended) return;
    this.els.round.textContent = `第 ${this.round} 回合`;
    this.defendingIds.clear();
    this.comboState = null;
    this.highlightRing(null);

    const state = this.cb.getState();
    const actors = [];

    state.partyIds.forEach(id => {
      const u = state.units[id];
      if (u.hp > 0) {
        const st = getComputedStats(state, id);
        actors.push({
          side: 'ally', id, name: CHARACTER_TEMPLATES[id].name,
          element: CHARACTER_TEMPLATES[id].element, spd: st.spd + Math.random() * 2.5
        });
      }
    });

    this.enemies.forEach((en, idx) => {
      if (en.hp > 0) {
        actors.push({
          side: 'enemy', idx, id: en.uid, name: en.name,
          element: en.element, spd: en.spd + Math.random() * 2.5
        });
      }
    });

    actors.sort((a, b) => b.spd - a.spd);
    this.turnQueue = actors.map((a, i) => ({ ...a, orderNum: i + 1, done: false }));
    this.turnCursor = 0;

    this.renderArena();
    this.processNextTurn();
  }

  getOrderNum(side, idOrIdx) {
    const found = this.turnQueue.find(t => t.side === side && (side === 'ally' ? t.id === idOrIdx : t.idx === idOrIdx));
    return found ? found.orderNum : '-';
  }

  ensureValidTarget() {
    if (!this.enemies[this.selectedEnemyIdx] || this.enemies[this.selectedEnemyIdx].hp <= 0) {
      const alive = this.enemies.findIndex(e => e.hp > 0);
      this.selectedEnemyIdx = alive >= 0 ? alive : 0;
    }
  }

  renderArena() {
    const state = this.cb.getState();
    this.ensureValidTarget();

    this.els.timeline.innerHTML = '';
    this.turnQueue.forEach((t, i) => {
      const chip = document.createElement('span');
      chip.className = `timeline-chip ${t.side}`;
      if (i === this.turnCursor) chip.classList.add('current');
      if (t.done) chip.classList.add('done');
      const el = ELEMENTS[t.element];
      const shortName = t.name.length > 2 ? t.name.slice(0, 1) : t.name.slice(0, 1);
      chip.innerHTML = `<strong>${t.orderNum}</strong> <span class="tl-full">${t.name}</span><span class="tl-short">${shortName}</span> <span class="el-tag ${el.css}">${el.name}</span>`;
      this.els.timeline.appendChild(chip);
    });

    this.els.frontRow.innerHTML = '';
    this.els.backRow.innerHTML = '';
    const activeTurn = this.turnQueue[this.turnCursor];

    state.partyIds.forEach(id => {
      const u = state.units[id];
      const tpl = CHARACTER_TEMPLATES[id];
      const st = getComputedStats(state, id);
      const el = ELEMENTS[tpl.element];
      const card = document.createElement('div');
      card.className = 'unit-card';
      card.dataset.unitId = id;
      if (u.hp <= 0) card.classList.add('dead');
      if (activeTurn && activeTurn.side === 'ally' && activeTurn.id === id) card.classList.add('active-turn');

      const hpPct = Math.round((u.hp / st.maxHp) * 100);
      const mpPct = Math.round((u.mp / st.maxMp) * 100);
      const ord = u.hp > 0 ? this.getOrderNum('ally', id) : '×';

      card.innerHTML = `
        <span class="unit-order-badge">${ord}</span>
        <img class="unit-avatar" src="${tpl.sprite}" alt="${tpl.name}" />
        <div class="unit-info">
          <div class="unit-name-row">
            <span class="unit-name">${tpl.name}</span>
            <span class="el-tag ${el.css}">${el.name}</span>
          </div>
          <div class="bar-row">
            <div class="bar-track"><div class="bar-fill hp" style="width:${hpPct}%"></div></div>
            <span class="bar-num">${u.hp}/${st.maxHp}</span>
          </div>
          <div class="bar-row">
            <div class="bar-track"><div class="bar-fill mp" style="width:${mpPct}%"></div></div>
            <span class="bar-num">气 ${u.mp}/${st.maxMp}</span>
          </div>
        </div>
      `;

      if (u.row === 'front') this.els.frontRow.appendChild(card);
      else this.els.backRow.appendChild(card);
    });

    // 渲染舞台化高清厚涂敌方立绘（支持多敌纵深镜像与 Boss 专属威压气场）
    this.els.enemySlots.innerHTML = '';
    this.enemies.forEach((en, idx) => {
      const card = document.createElement('div');
      card.className = `unit-card enemy-card ${en.isBoss ? 'boss-card' : ''} ${idx % 2 === 1 ? 'offset-alt' : ''}`;
      card.dataset.enemyIdx = idx;
      if (en.hp <= 0) card.classList.add('dead');
      if (idx === this.selectedEnemyIdx && en.hp > 0) card.classList.add('targeted');
      if (activeTurn && activeTurn.side === 'enemy' && activeTurn.idx === idx) card.classList.add('active-turn');

      const hpPct = Math.max(0, Math.round((en.hp / en.maxHp) * 100));
      const el = ELEMENTS[en.element];
      const ord = en.hp > 0 ? this.getOrderNum('enemy', idx) : '×';
      const spriteCls = [
        'enemy-sprite-img',
        idx % 2 === 1 ? 'mirror' : '',
        en.isBoss ? 'is-boss' : '',
        en.corrupted ? 'corrupted' : '',
        en.aura === 'boss' ? 'aura-boss' : en.aura === 'crimson' ? 'aura-crimson' : ''
      ].filter(Boolean).join(' ');

      card.innerHTML = `
        <span class="unit-order-badge">${ord}</span>
        <div class="enemy-portrait-wrap">
          <div class="enemy-stage-halo"></div>
          <img class="${spriteCls}" src="${en.sprite}" alt="${en.name}" />
        </div>
        <div class="unit-info enemy-plate">
          <div class="unit-name-row">
            <span class="unit-name">${en.name}</span>
            <span>
              ${idx === this.selectedEnemyIdx && en.hp > 0 ? '<span class="target-tag">集火</span> ' : ''}
              <span class="el-tag ${el.css}">${el.name}</span>
            </span>
          </div>
          <div class="bar-row">
            <div class="bar-track"><div class="bar-fill hp enemy" style="width:${hpPct}%"></div></div>
            <span class="bar-num">${en.hp}/${en.maxHp}</span>
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        if (en.hp <= 0 || this.busy || this.ended) return;
        this.selectedEnemyIdx = idx;
        audio.playClick();
        this.renderArena();
        if (activeTurn && activeTurn.side === 'ally') this.updateComboHint(activeTurn.id);
      });

      this.els.enemySlots.appendChild(card);
    });
  }

  processNextTurn() {
    if (this.ended || this.checkBattleEnd()) return;

    while (this.turnCursor < this.turnQueue.length) {
      const cur = this.turnQueue[this.turnCursor];
      const state = this.cb.getState();
      const alive = cur.side === 'ally' ? state.units[cur.id].hp > 0 : this.enemies[cur.idx].hp > 0;
      if (alive) break;
      cur.done = true;
      this.turnCursor++;
    }

    if (this.turnCursor >= this.turnQueue.length) {
      this.round++;
      setTimeout(() => this.startRound(), 420);
      return;
    }

    this.renderArena();
    const cur = this.turnQueue[this.turnCursor];
    if (cur.side === 'ally') {
      this.showPlayerCommands(cur.id);
    } else {
      this.disableCommands('敌方正在出手…', true);
      setTimeout(() => this.executeEnemyTurn(cur.idx), 540);
    }
  }

  predictCombo(element, targetIdx) {
    if (!element || element === 'none') return 1;
    if (!this.comboState || this.comboState.targetIdx !== targetIdx) return 1;
    const needed = ELEMENTS[this.comboState.lastElement]?.next;
    return needed === element ? Math.min(5, this.comboState.count + 1) : 1;
  }

  updateComboHint(unitId) {
    const tpl = CHARACTER_TEMPLATES[unitId];
    const nextCombo = this.predictCombo(tpl.element, this.selectedEnemyIdx);
    const targetName = this.enemies[this.selectedEnemyIdx]?.name || '敌人';
    if (nextCombo >= 2) {
      const mult = COMBO_MULTIPLIERS[nextCombo];
      this.els.actorHint.innerHTML = `<strong style="color:#ffe8a3">🔥 集火【${targetName}】将触发 ${CN_NUM[nextCombo] || nextCombo}连击（伤害 ×${mult.toFixed(2)}）！</strong>`;
    } else if (tpl.element === 'none') {
      this.els.actorHint.textContent = '孤鸿剑客独立爆发（高会心），不入五行连击环。';
    } else {
      const nextElName = ELEMENTS[ELEMENTS[tpl.element].next]?.name || '';
      this.els.actorHint.textContent = `当前【${ELEMENTS[tpl.element].name}】属性，命中后可由【${nextElName}】属性同伴衔接连击。`;
    }
  }

  showPlayerCommands(unitId) {
    if (this.ended) return;
    this.busy = false;
    const state = this.cb.getState();
    const u = state.units[unitId];
    const tpl = CHARACTER_TEMPLATES[unitId];
    const isFront = u.row === 'front';

    this.els.actorName.textContent = `${tpl.name} 行动`;
    this.els.actorRole.textContent = isFront ? '前排 · 武技近战' : '后排 · 道法奇门';
    this.updateComboHint(unitId);

    this.els.cmdButtons.innerHTML = '';
    this.els.subDrawer.classList.add('hidden');
    this.els.subDrawer.innerHTML = '';

    const basicSkill = SKILLS[isFront ? tpl.basicPhys : tpl.basicMagic];
    const btnBasic = document.createElement('button');
    btnBasic.className = 'cmd-btn';
    btnBasic.textContent = `${isFront ? '⚔' : '✦'} ${basicSkill.name}`;
    btnBasic.addEventListener('click', () => this.executeAllySkill(unitId, basicSkill));
    this.els.cmdButtons.appendChild(btnBasic);

    const usableSkills = u.skills
      .map(sid => SKILLS[sid])
      .filter(sk => sk && (isFront ? sk.type === 'phys' : (sk.type === 'magic' || sk.type === 'heal')));

    const btnSkill = document.createElement('button');
    btnSkill.className = 'cmd-btn';
    btnSkill.textContent = isFront ? '🔥 武学绝技' : '✨ 道法奇术';
    btnSkill.disabled = usableSkills.length === 0;
    btnSkill.addEventListener('click', () => {
      if (this.busy || this.ended) return;
      audio.playClick();
      this.openSubDrawer(usableSkills.map(sk => ({
        label: `${sk.name} (气${sk.mpCost})`,
        disabled: u.mp < sk.mpCost,
        onClick: () => this.executeAllySkill(unitId, sk)
      })));
    });
    this.els.cmdButtons.appendChild(btnSkill);

    const usableItems = Object.entries(state.inventory)
      .filter(([id, cnt]) => cnt > 0 && (ITEMS[id]?.category === 'consumable' || ITEMS[id]?.category === 'talisman'))
      .map(([id, cnt]) => ({ item: ITEMS[id], cnt }));

    const btnItem = document.createElement('button');
    btnItem.className = 'cmd-btn';
    btnItem.textContent = '📜 丹药符箓';
    btnItem.disabled = usableItems.length === 0;
    btnItem.addEventListener('click', () => {
      if (this.busy || this.ended) return;
      audio.playClick();
      this.openSubDrawer(usableItems.map(({ item, cnt }) => ({
        label: `${item.name} ×${cnt}`,
        disabled: false,
        onClick: () => this.executeAllyItem(unitId, item)
      })));
    });
    this.els.cmdButtons.appendChild(btnItem);

    const btnDef = document.createElement('button');
    btnDef.className = 'cmd-btn';
    btnDef.textContent = '🛡 防御调息';
    btnDef.addEventListener('click', () => {
      if (this.busy || this.ended) return;
      this.disableCommands('调息中…');
      audio.playClick();
      this.defendingIds.add(unitId);
      const st = getComputedStats(state, unitId);
      const mpGain = Math.min(st.maxMp - u.mp, 10);
      u.mp += mpGain;
      this.log(`${tpl.name} 摆开守势并调息回气（真气 +${mpGain}）。`);
      this.finishCurrentTurn();
    });
    this.els.cmdButtons.appendChild(btnDef);
  }

  openSubDrawer(options) {
    this.els.subDrawer.innerHTML = '';
    options.forEach(opt => {
      const b = document.createElement('button');
      b.className = 'sub-cmd-btn';
      b.textContent = opt.label;
      b.disabled = opt.disabled;
      b.addEventListener('click', () => opt.onClick());
      this.els.subDrawer.appendChild(b);
    });
    this.els.subDrawer.classList.remove('hidden');
  }

  disableCommands(msg, isEnemy = false) {
    this.busy = true;
    this.els.actorName.textContent = msg;
    if (isEnemy) {
      this.els.actorRole.textContent = '敌方回合';
      this.els.actorHint.textContent = '敌阵正在伺机出招，静候应对…';
    } else {
      this.els.actorHint.textContent = '招式灵气流转中…';
    }
    this.els.cmdButtons.querySelectorAll('button').forEach(btn => { btn.disabled = true; });
    this.els.subDrawer.classList.add('hidden');
  }

  executeAllySkill(unitId, skill) {
    if (this.busy || this.ended) return;
    this.disableCommands('招式施展中…');

    const state = this.cb.getState();
    const u = state.units[unitId];
    const tpl = CHARACTER_TEMPLATES[unitId];
    const st = getComputedStats(state, unitId);
    u.mp = Math.max(0, u.mp - (skill.mpCost || 0));

    this.pendingFx.push({ type: 'lunge', side: 'ally', idOrIdx: unitId, cls: 'lunge-right' });

    if (skill.type === 'heal') {
      audio.playHeal();
      const targets = skill.targetAll
        ? state.partyIds.filter(id => state.units[id].hp > 0)
        : [this.findMostInjuredAlly()];
      targets.forEach(tid => {
        const tu = state.units[tid];
        const tst = getComputedStats(state, tid);
        const amount = Math.round(st.mag * skill.power + 26);
        tu.hp = Math.min(tst.maxHp, tu.hp + amount);
        this.spawnFloat('ally', tid, `+${amount}`, 'heal');
        this.pendingFx.push({ type: 'vfx', side: 'ally', idOrIdx: tid, element: 'heal', combo: 1 });
      });
      this.log(`${tpl.name} 施展【${skill.name}】，温润灵光抚平同伴伤势！`);
      this.finishCurrentTurn();
      return;
    }

    this.ensureValidTarget();
    const targetIndices = skill.targetAll
      ? this.enemies.map((e, i) => (e.hp > 0 ? i : -1)).filter(i => i >= 0)
      : [this.selectedEnemyIdx];

    let comboTriggered = 1;
    if (!skill.targetAll && targetIndices.length === 1) {
      comboTriggered = this.advanceCombo(tpl.element, targetIndices[0]);
    } else {
      this.comboState = null;
      this.highlightRing(null);
    }

    const mult = COMBO_MULTIPLIERS[comboTriggered] || 1.0;

    targetIndices.forEach(eIdx => {
      const en = this.enemies[eIdx];
      const baseAtk = skill.type === 'phys' ? st.atk : st.mag;
      let raw = (baseAtk * 1.85 - en.def * 0.55) * skill.power;
      raw = Math.max(12, raw * (0.94 + Math.random() * 0.14));

      let isCrit = false;
      const critChance = 0.08 + (skill.critBonus || 0);
      if (Math.random() < critChance) {
        raw *= 1.48;
        isCrit = true;
      }

      const finalDmg = Math.max(10, Math.round(raw * mult));
      en.hp = Math.max(0, en.hp - finalDmg);
      this.shakeUnit('enemy', eIdx);
      this.spawnFloat('enemy', eIdx, `${isCrit ? '会心 ' : ''}-${finalDmg}`, comboTriggered >= 2 ? 'combo' : '');
      this.pendingFx.push({ type: 'vfx', side: 'enemy', idOrIdx: eIdx, element: tpl.element, combo: comboTriggered });

      if (comboTriggered >= 2) {
        this.log(`🔥 【${CN_NUM[comboTriggered] || comboTriggered}连击 ×${mult.toFixed(2)}】${tpl.name} 衔接五行施展【${skill.name}】，对 ${en.name} 造成 ${finalDmg} 点重创！`, 'combo-log');
      } else {
        this.log(`${tpl.name} 施展【${skill.name}】，对 ${en.name} 造成 ${finalDmg} 点伤害${isCrit ? '（会心！）' : ''}。`);
      }
    });

    if (comboTriggered >= 2) {
      audio.playCombo(comboTriggered);
      this.showComboBanner(comboTriggered, mult, tpl.element);
      this.triggerScreenShake();
    } else {
      audio.playHit();
    }

    this.finishCurrentTurn();
  }

  executeAllyItem(unitId, item) {
    if (this.busy || this.ended) return;
    this.disableCommands('道具生效中…');

    const state = this.cb.getState();
    const tpl = CHARACTER_TEMPLATES[unitId];
    addItem(state, item.id, -1);

    if (item.effect === 'heal_hp') {
      audio.playHeal();
      const tid = this.findMostInjuredAlly();
      const tu = state.units[tid];
      const tst = getComputedStats(state, tid);
      tu.hp = Math.min(tst.maxHp, tu.hp + item.value);
      this.spawnFloat('ally', tid, `+${item.value}`, 'heal');
      this.pendingFx.push({ type: 'vfx', side: 'ally', idOrIdx: tid, element: 'heal', combo: 1 });
      this.log(`${tpl.name} 使用【${item.name}】，为 ${CHARACTER_TEMPLATES[tid].name} 恢复 ${item.value} 点气血。`);
    } else if (item.effect === 'heal_mp') {
      audio.playHeal();
      const u = state.units[unitId];
      const st = getComputedStats(state, unitId);
      u.mp = Math.min(st.maxMp, u.mp + item.value);
      this.pendingFx.push({ type: 'vfx', side: 'ally', idOrIdx: unitId, element: 'water', combo: 1 });
      this.log(`${tpl.name} 饮下【${item.name}】，恢复 ${item.value} 点真气。`);
    } else if (item.effect === 'revive') {
      audio.playHeal();
      const deadId = state.partyIds.find(id => state.units[id].hp <= 0) || unitId;
      const du = state.units[deadId];
      const dst = getComputedStats(state, deadId);
      du.hp = Math.min(dst.maxHp, Math.max(du.hp, item.value));
      this.spawnFloat('ally', deadId, `+${item.value}`, 'heal');
      this.pendingFx.push({ type: 'vfx', side: 'ally', idOrIdx: deadId, element: 'heal', combo: 2 });
      this.log(`${tpl.name} 以【${item.name}】令 ${CHARACTER_TEMPLATES[deadId].name} 重振旗鼓！`);
    } else if (item.effect === 'heal_all') {
      audio.playHeal();
      state.partyIds.forEach(id => {
        const pu = state.units[id];
        if (pu.hp > 0) {
          const pst = getComputedStats(state, id);
          pu.hp = Math.min(pst.maxHp, pu.hp + item.value);
          this.spawnFloat('ally', id, `+${item.value}`, 'heal');
          this.pendingFx.push({ type: 'vfx', side: 'ally', idOrIdx: id, element: 'heal', combo: 1 });
        }
      });
      this.log(`${tpl.name} 祭出【${item.name}】，全员气血恢复 ${item.value} 点！`);
    } else if (item.effect === 'dmg_single') {
      this.ensureValidTarget();
      const eIdx = this.selectedEnemyIdx;
      const en = this.enemies[eIdx];
      const elKey = item.element || tpl.element;
      const comboTriggered = this.advanceCombo(elKey, eIdx);
      const mult = COMBO_MULTIPLIERS[comboTriggered] || 1.0;
      const dmg = Math.round(item.power * mult);
      en.hp = Math.max(0, en.hp - dmg);
      this.shakeUnit('enemy', eIdx);
      this.spawnFloat('enemy', eIdx, `-${dmg}`, comboTriggered >= 2 ? 'combo' : '');
      this.pendingFx.push({ type: 'vfx', side: 'enemy', idOrIdx: eIdx, element: elKey, combo: comboTriggered });
      if (comboTriggered >= 2) {
        audio.playCombo(comboTriggered);
        this.showComboBanner(comboTriggered, mult, elKey);
        this.triggerScreenShake();
        this.log(`🔥 【${CN_NUM[comboTriggered] || comboTriggered}连击】${tpl.name} 祭出【${item.name}】，重创 ${en.name} ${dmg} 点！`, 'combo-log');
      } else {
        audio.playHit();
        this.log(`${tpl.name} 祭出【${item.name}】，对 ${en.name} 造成 ${dmg} 点伤害！`);
      }
    } else if (item.effect === 'dmg_all') {
      audio.playHit();
      this.comboState = null;
      this.enemies.forEach((en, idx) => {
        if (en.hp > 0) {
          en.hp = Math.max(0, en.hp - item.power);
          this.shakeUnit('enemy', idx);
          this.spawnFloat('enemy', idx, `-${item.power}`, '');
          this.pendingFx.push({ type: 'vfx', side: 'enemy', idOrIdx: idx, element: 'water', combo: 1 });
        }
      });
      this.log(`${tpl.name} 祭出【${item.name}】，寒潮席卷敌阵全体！`);
    }

    this.finishCurrentTurn();
  }

  advanceCombo(element, targetIdx) {
    if (!element || element === 'none') {
      this.comboState = null;
      this.highlightRing(null);
      return 1;
    }
    const nextCount = this.predictCombo(element, targetIdx);
    this.comboState = { targetIdx, lastElement: element, count: nextCount };
    this.highlightRing(element);
    return nextCount;
  }

  executeEnemyTurn(eIdx) {
    if (this.ended) return;
    const en = this.enemies[eIdx];
    const state = this.cb.getState();

    if (this.comboState && this.comboState.count >= 1) {
      this.comboState = null;
      this.highlightRing(null);
    }

    const aliveAllies = state.partyIds.filter(id => state.units[id].hp > 0);
    if (aliveAllies.length === 0) {
      this.finishCurrentTurn();
      return;
    }

    this.pendingFx.push({ type: 'lunge', side: 'enemy', idOrIdx: eIdx, cls: 'lunge-left' });

    const frontAlive = aliveAllies.filter(id => state.units[id].row === 'front');
    const pool = (frontAlive.length > 0 && !en.usesMagic) ? frontAlive : aliveAllies;

    if (en.isBoss && Math.random() < 0.35) {
      audio.playHit();
      this.triggerScreenShake();
      aliveAllies.forEach(tid => {
        const tu = state.units[tid];
        const tst = getComputedStats(state, tid);
        let dmg = Math.max(10, Math.round(en.mag * 1.15 - tst.def * 0.5));
        if (this.defendingIds.has(tid)) dmg = Math.round(dmg * 0.55);
        tu.hp = Math.max(0, tu.hp - dmg);
        this.shakeUnit('ally', tid);
        this.spawnFloat('ally', tid, `-${dmg}`, '');
        this.pendingFx.push({ type: 'vfx', side: 'ally', idOrIdx: tid, element: 'fire', combo: 2 });
      });
      this.log(`⚠ ${en.name} 施放【劫火焚天】，席卷我方全体！我方连击中断！`, 'warn-log');
    } else {
      const targetId = pool[Math.floor(Math.random() * pool.length)];
      const tu = state.units[targetId];
      const tst = getComputedStats(state, targetId);
      const atkVal = en.usesMagic ? en.mag : en.atk;
      let dmg = Math.max(8, Math.round((atkVal * 1.45 - tst.def * 0.6) * (0.9 + Math.random() * 0.2)));
      if (this.defendingIds.has(targetId)) dmg = Math.round(dmg * 0.5);
      tu.hp = Math.max(0, tu.hp - dmg);
      audio.playHit();
      this.shakeUnit('ally', targetId);
      this.spawnFloat('ally', targetId, `-${dmg}`, '');
      this.pendingFx.push({ type: 'vfx', side: 'ally', idOrIdx: targetId, element: en.element, combo: 1 });
      this.log(`${en.name} 突袭 ${CHARACTER_TEMPLATES[targetId].name}，造成 ${dmg} 点伤害！`, 'warn-log');
    }

    this.finishCurrentTurn();
  }

  findMostInjuredAlly() {
    const state = this.cb.getState();
    let bestId = state.partyIds[0];
    let lowestRatio = 2;
    state.partyIds.forEach(id => {
      const u = state.units[id];
      if (u.hp > 0) {
        const st = getComputedStats(state, id);
        const ratio = u.hp / st.maxHp;
        if (ratio < lowestRatio) {
          lowestRatio = ratio;
          bestId = id;
        }
      }
    });
    return bestId;
  }

  finishCurrentTurn() {
    if (this.turnQueue[this.turnCursor]) this.turnQueue[this.turnCursor].done = true;
    this.turnCursor++;
    this.renderArena();
    this.flushFx();
    setTimeout(() => this.processNextTurn(), 720);
  }

  flushFx() {
    const queue = this.pendingFx.splice(0, this.pendingFx.length);
    queue.forEach(fx => {
      const sel = fx.side === 'ally' ? `[data-unit-id="${fx.idOrIdx}"]` : `[data-enemy-idx="${fx.idOrIdx}"]`;
      const el = document.querySelector(sel);
      if (fx.type === 'vfx') {
        const vfxTarget = fx.side === 'enemy' ? `${sel} .enemy-portrait-wrap` : sel;
        this.vfx.burst(document.querySelector(vfxTarget) ? vfxTarget : sel, fx.element, fx.combo);
        return;
      }
      if (!el) return;
      if (fx.type === 'shake') {
        el.classList.remove('hit-shake');
        void el.offsetWidth;
        el.classList.add('hit-shake');
      } else if (fx.type === 'lunge') {
        el.classList.remove('lunge-right', 'lunge-left');
        void el.offsetWidth;
        el.classList.add(fx.cls);
      } else if (fx.type === 'float') {
        const span = document.createElement('span');
        span.className = `dmg-float ${fx.cls || ''}`;
        span.textContent = fx.text;
        const anchor = fx.side === 'enemy' ? (el.querySelector('.enemy-portrait-wrap') || el) : el;
        anchor.appendChild(span);
        setTimeout(() => span.remove(), 980);
      }
    });
  }

  triggerScreenShake() {
    if (!this.els.arena) return;
    this.els.arena.classList.remove('stage-shake');
    void this.els.arena.offsetWidth;
    this.els.arena.classList.add('stage-shake');
  }

  checkBattleEnd() {
    if (this.ended) return true;
    const state = this.cb.getState();
    const allEnemiesDead = this.enemies.every(e => e.hp <= 0);
    const allAlliesDead = state.partyIds.every(id => state.units[id].hp <= 0);

    if (allEnemiesDead) {
      this.ended = true;
      this.disableCommands('🎉 战斗胜利！正在结算…');
      const totalExp = this.enemies.reduce((s, e) => s + e.exp, 0);
      const totalGold = this.enemies.reduce((s, e) => s + e.gold, 0);
      state.gold += totalGold;
      const newlyReady = applyBattleExp(state, totalExp);
      audio.playLevelUp();

      this.log(`🎉 战斗胜利！获得战利银两 ${totalGold} 两，全员经验倒计减少 ${totalExp}！`, 'combo-log');
      if (newlyReady.length > 0) {
        this.cb.showToast(`★ ${newlyReady.join('、')} 经验已满！回【归云客栈】投宿即可升级！`, 'gold');
      }

      const cb = this.onFinish;
      this.onFinish = null;
      setTimeout(() => {
        if (cb) cb({ won: true, totalExp, totalGold, newlyReady });
      }, 980);
      return true;
    }

    if (allAlliesDead) {
      this.ended = true;
      this.disableCommands('全员退回客栈休整…');
      state.partyIds.forEach(id => {
        const st = getComputedStats(state, id);
        state.units[id].hp = Math.max(1, Math.round(st.maxHp * 0.6));
      });
      this.log('全员力竭败退，幸得乡邻护送返回归云客栈休整……', 'warn-log');
      const cb = this.onFinish;
      this.onFinish = null;
      setTimeout(() => {
        if (cb) cb({ won: false });
      }, 1000);
      return true;
    }

    return false;
  }

  highlightRing(activeEl) {
    document.querySelectorAll('.wuxing-ring-hint .el-tag').forEach(tag => {
      tag.classList.toggle('lit', activeEl && tag.dataset.el === activeEl);
    });
  }

  showComboBanner(count, mult, elementKey) {
    const phrase = count >= 5 ? '五连 · 五行归元！' : `${CN_NUM[count] || count}连 · ${ELEMENTS[elementKey]?.comboPhrase || '五行相生'}`;
    this.els.comboCount.textContent = phrase;
    this.els.comboDesc.textContent = `五行相生共鸣 · 伤害 ×${mult.toFixed(2)}`;
    this.els.comboBanner.classList.remove('hidden');
    clearTimeout(this.comboHideTimer);
    this.comboHideTimer = setTimeout(() => this.hideComboBanner(), 1500);
  }

  hideComboBanner() { this.els.comboBanner.classList.add('hidden'); }
  shakeUnit(side, idOrIdx) { this.pendingFx.push({ type: 'shake', side, idOrIdx }); }
  spawnFloat(side, idOrIdx, text, cls) { this.pendingFx.push({ type: 'float', side, idOrIdx, text, cls }); }

  log(msg, cls = '') {
    const p = document.createElement('p');
    if (cls) p.className = cls;
    p.textContent = msg;
    this.els.log.appendChild(p);
    this.els.log.scrollTop = this.els.log.scrollHeight;
  }
}
