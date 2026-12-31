/**
 * 《红泪 · 朱砂渡（红颜侠女篇）》全新商业级动作感战斗引擎
 * 模式：全屏水墨擂台 · 气韵破锋斩 QTE × 见切弹反 × 男主全屏斜切 Cut-in × 雅斗破阵
 * 彻底告别“左卡打右卡”，兼具拳拳到肉的武侠打击感与五行连携策略！
 */

import { CHARACTER_TEMPLATES, COMBO_MULTIPLIERS, ELEMENTS, SKILLS } from '../data/characters.js';
import { ITEMS } from '../data/items.js';
import { ENEMY_TEMPLATES } from '../data/quests.js';
import { getComputedStats, applyBattleExp } from './state.js';
import { audio } from './audio.js';
import { BattleVfx } from './vfx.js';

const CN_NUM = { 1: '一', 2: '二', 3: '三', 4: '四', 5: '五' };

/** 五位男主全屏斜切 Cut-in 专属战斗台词 */
const CUTIN_QUOTES = {
  jinli: [
    '终南太极，刚柔并济——看掌！',
    '赤泪在手，邪祟休想前进一步！'
  ],
  chiyang: [
    '苏妙瑞闪开，看我镇远青龙破霄！',
    '伤她一根汗毛，本少爷拆了你的骨头！'
  ],
  qingzhou: [
    '别怕，退到顾某身后——青藤醉梦！',
    '醉月坊的规矩，动我的人，得留条命下来。'
  ],
  suheng: [
    '敢惊扰妙瑞……这根金针，便算温某的诊金吧。',
    '放心，有我在，绝不会让你受半点轻伤。'
  ],
  xuanlan: [
    '愚蠢的破绽——星河倒倾，紫微镇邪！',
    '算准了你这一步，苏妙瑞，跟紧我的星轨！'
  ],
  shuangren: [
    '孤鸿断雪！——苏姑娘，退后半步。',
    '剑锋所指，无人可近你身侧三尺！'
  ]
};

/** 致敬《江南才子唐伯虎》文武双比：强敌蓄力大招时的【雅斗 · 破阵拆招】题库 */
const DUEL_RIDDLES = [
  {
    prompt: '敌首催动【幽水寒煞阵】，寒气沿地脉蔓延！请以五行相克之理一招破阵：',
    choices: [
      { label: '【以土克水】厚土镇岳，断其水脉！', correct: true },
      { label: '【以火硬拼】烈火扑水，强行对撞！', correct: false }
    ]
  },
  {
    prompt: '对手刀势如猛火燎原，门户大开于下盘！当以何策智破？',
    choices: [
      { label: '【借力打力】太极卸劲，直点其肋下破绽！', correct: true },
      { label: '【正面硬扛】双掌齐出，与之拼耗内力！', correct: false }
    ]
  },
  {
    prompt: '敌阵结出【金戈杀意】封锁退路，剑气森寒！五行之中何者克金？',
    choices: [
      { label: '【以火克金】赤焰焚锋，熔其金煞！', correct: true },
      { label: '【以木挡刃】青藤缠绕，硬接锋芒！', correct: false }
    ]
  },
  {
    prompt: '玄煞妖氛借【枯木阴藤】汲取生机，转瞬便要回血！当以何招斩断？',
    choices: [
      { label: '【以金克木】白虎金芒，一刃断根！', correct: true },
      { label: '【以水浇灌】寒潮冲刷，试探虚实！', correct: false }
    ]
  }
];

export class BattleEngine {
  constructor(callbacks) {
    this.cb = callbacks; // { getState, showToast }
    this.quest = null;
    this.onFinish = null;
    this.enemies = [];
    this.selectedEnemyIdx = 0;
    this.round = 1;
    this.actionsLeft = 2; // 每大回合我方可连续打出 2~3 次爽快连击（视队友数）
    this.usedAllyThisRound = new Set();
    this.comboState = null; // { targetIdx, lastElement, count }
    this.busy = false;
    this.ended = false;
    this.easyMode = false; // false = 侠客手操, true = 轻松自动辅助

    // 交互 QTE / 弹反 / 雅斗状态句柄
    this.activeQte = null;
    this.activeParry = null;
    this.activeDuel = null;
    this.timers = new Set();

    this.vfx = new BattleVfx('battle-vfx-canvas');

    this.els = {
      screen: document.getElementById('screen-battle'),
      bg: document.getElementById('battle-bg'),
      arena: document.getElementById('battle-arena'),
      title: document.getElementById('battle-title'),
      round: document.getElementById('battle-round'),
      btnAutoMode: document.getElementById('btn-battle-auto-mode'),
      partySprites: document.getElementById('battle-party-sprites'),
      enemies: document.getElementById('battle-enemies'),
      heroDash: document.getElementById('battle-hero-dash'),
      heroDashImg: document.getElementById('battle-hero-dash-img'),
      comboBanner: document.getElementById('combo-banner'),
      comboCount: document.getElementById('combo-count'),
      comboDesc: document.getElementById('combo-desc'),
      // 交互层
      qteOverlay: document.getElementById('qte-slash-overlay'),
      qteTitle: document.getElementById('qte-slash-title'),
      qteCursor: document.getElementById('qte-cursor'),
      btnQteStrike: document.getElementById('btn-qte-strike'),
      parryOverlay: document.getElementById('parry-overlay'),
      parryBtn: document.getElementById('btn-parry-trigger'),
      parryRingOuter: document.getElementById('parry-ring-outer'),
      parryTip: document.getElementById('parry-tip'),
      duelOverlay: document.getElementById('duel-overlay'),
      duelPrompt: document.getElementById('duel-prompt'),
      duelTimerFill: document.getElementById('duel-timer-fill'),
      duelChoices: document.getElementById('duel-choices'),
      cutinBanner: document.getElementById('cutin-banner'),
      cutinSprite: document.getElementById('cutin-sprite'),
      cutinTag: document.getElementById('cutin-tag'),
      cutinName: document.getElementById('cutin-name'),
      cutinQuote: document.getElementById('cutin-quote'),
      // 底部操作台
      dockHeroAvatar: document.getElementById('dock-hero-avatar'),
      actorName: document.getElementById('battle-actor-name'),
      actorRole: document.getElementById('battle-actor-role'),
      actorHint: document.getElementById('battle-actor-hint'),
      dockHpFill: document.getElementById('dock-hp-fill'),
      dockHpText: document.getElementById('dock-hp-text'),
      dockMpFill: document.getElementById('dock-mp-fill'),
      dockMpText: document.getElementById('dock-mp-text'),
      cmdButtons: document.getElementById('battle-cmd-buttons'),
      subDrawer: document.getElementById('battle-sub-drawer'),
      allyOrbs: document.getElementById('battle-ally-orbs'),
      log: document.getElementById('battle-log')
    };

    this.bindInteractiveEvents();
  }

  schedule(fn, ms) {
    const id = setTimeout(() => {
      this.timers.delete(id);
      if (!this.ended) fn();
    }, ms);
    this.timers.add(id);
    return id;
  }

  clearAllTimers() {
    this.timers.forEach(id => clearTimeout(id));
    this.timers.clear();
    if (this.activeQte?.raf) cancelAnimationFrame(this.activeQte.raf);
    if (this.activeParry?.raf) cancelAnimationFrame(this.activeParry.raf);
    if (this.activeDuel?.raf) cancelAnimationFrame(this.activeDuel.raf);
    this.activeQte = null;
    this.activeParry = null;
    this.activeDuel = null;
  }

  bindInteractiveEvents() {
    if (this.els.btnAutoMode) {
      this.els.btnAutoMode.addEventListener('click', () => {
        this.easyMode = !this.easyMode;
        audio.playClick();
        this.els.btnAutoMode.textContent = this.easyMode ? '🍃 轻松辅助' : '⚔ 侠客手操';
        this.els.btnAutoMode.classList.toggle('active', this.easyMode);
        this.cb.showToast(
          this.easyMode ? '已切至【轻松辅助】：破锋斩与见切弹反将自动完美卡点！' : '已切至【侠客手操】：亲手卡点破锋与见切弹反，畅享极致打击感！',
          'gold'
        );
      });
    }

    const fireQte = (e) => {
      if (!this.activeQte) return;
      if (e) e.stopPropagation();
      this.resolveQteStrike();
    };
    this.els.btnQteStrike?.addEventListener('click', fireQte);
    this.els.qteOverlay?.addEventListener('click', fireQte);

    const fireParry = (e) => {
      if (!this.activeParry) return;
      if (e) e.stopPropagation();
      this.resolveParryPress();
    };
    this.els.parryBtn?.addEventListener('click', fireParry);
    this.els.parryOverlay?.addEventListener('click', fireParry);

    document.addEventListener('keydown', (e) => {
      if (this.ended || !this.els.screen?.classList.contains('active')) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        if (this.activeQte) {
          e.preventDefault();
          this.resolveQteStrike();
        } else if (this.activeParry) {
          e.preventDefault();
          this.resolveParryPress();
        }
      }
    });
  }

  startBattle(quest, onFinish) {
    this.clearAllTimers();
    this.quest = quest;
    this.onFinish = onFinish;
    this.round = 1;
    this.comboState = null;
    this.busy = false;
    this.ended = false;
    this.selectedEnemyIdx = 0;
    this.usedAllyThisRound.clear();

    this.els.title.textContent = quest.title;
    this.els.bg.style.backgroundImage = `url('${quest.bg || 'assets/images/bg_pier_night.jpg'}')`;
    this.hideAllOverlays();
    this.els.comboBanner.classList.add('hidden');
    this.vfx.resize();

    this.enemies = quest.enemies.map((tid, idx) => {
      const tpl = ENEMY_TEMPLATES[tid];
      const maxPosture = tpl.isBoss ? 120 : Math.round(tpl.maxHp * 0.55);
      return {
        ...tpl,
        instanceId: `en_${idx}`,
        hp: tpl.maxHp,
        posture: maxPosture,
        maxPosture,
        broken: false,
        duelTriggered: false
      };
    });

    this.setTicker('⚔ 擂台已开！点击【气韵破锋斩】卡点重击，或点击右侧发光男主玉盘发动五行连携 Cut-in！', 'combo');
    this.startPlayerPhase();
  }

  hideAllOverlays() {
    this.els.qteOverlay?.classList.add('hidden');
    this.els.parryOverlay?.classList.add('hidden');
    this.els.duelOverlay?.classList.add('hidden');
    this.els.cutinBanner?.classList.add('hidden');
    this.els.heroDash?.classList.add('hidden');
  }

  setTicker(msg, cls = '') {
    if (!this.els.log) return;
    this.els.log.textContent = msg;
    this.els.log.className = `battle-ticker-text ${cls}`;
  }

  ensureValidTarget() {
    if (!this.enemies[this.selectedEnemyIdx] || this.enemies[this.selectedEnemyIdx].hp <= 0) {
      const alive = this.enemies.findIndex(e => e.hp > 0);
      this.selectedEnemyIdx = alive >= 0 ? alive : 0;
    }
  }

  startPlayerPhase() {
    if (this.ended || this.checkBattleEnd()) return;
    const state = this.cb.getState();
    this.els.round.textContent = `第 ${this.round} 合`;
    // 每回合行动次数 = 2~3 次（可先让顾青舟/霍赤阳/苏妙瑞打出一套 2~3 连击！）
    const aliveCount = state.partyIds.filter(id => state.units[id].hp > 0).length;
    this.actionsLeft = Math.min(3, Math.max(2, aliveCount - 1));
    this.usedAllyThisRound.clear();
    this.busy = false;
    this.renderStage();
    this.renderDock();
    this.highlightRing(this.comboState?.lastElement || null);
  }

  /** 渲染中央 HD-2D 3D 透视擂台：左前我方32-bit像素小人列阵 + 右侧巨型像素强敌 */
  renderStage() {
    this.ensureValidTarget();
    this.renderPartySprites();
    this.els.enemies.innerHTML = '';

    const sameTypeCount = {};
    this.enemies.forEach(e => { sameTypeCount[e.id] = (sameTypeCount[e.id] || 0) + 1; });
    const seenType = {};

    this.enemies.forEach((en, idx) => {
      seenType[en.id] = (seenType[en.id] || 0) + 1;
      const dupIndex = seenType[en.id];
      const isVariantB = sameTypeCount[en.id] > 1 && dupIndex % 2 === 0;
      const displayName = sameTypeCount[en.id] > 1 ? `${en.name}·${['甲', '乙', '丙', '丁'][dupIndex - 1] || dupIndex}` : en.name;

      const unit = document.createElement('div');
      unit.className = `stage-enemy ${en.isBoss ? 'is-boss' : ''} ${isVariantB ? 'enemy-variant-b' : ''} ${idx === this.selectedEnemyIdx && en.hp > 0 ? 'targeted' : ''} ${en.hp <= 0 ? 'dead' : ''} ${en.broken ? 'broken' : ''}`;
      unit.dataset.enemyIdx = idx;

      const hpPct = Math.max(0, Math.round((en.hp / en.maxHp) * 100));
      const posPct = Math.max(0, Math.round((en.posture / en.maxPosture) * 100));
      const el = ELEMENTS[en.element];
      const spriteCls = [
        'stage-enemy-sprite',
        'pixel-art',
        en.flipLeft ? 'mirror' : '',
        en.isBoss ? 'boss-scale' : '',
        en.corrupted ? 'corrupted' : '',
        en.aura === 'boss' ? 'aura-boss' : en.aura === 'crimson' ? 'aura-crimson' : ''
      ].filter(Boolean).join(' ');

      unit.innerHTML = `
        <div class="stage-enemy-hud">
          <div class="stage-enemy-name-row">
            <span class="stage-enemy-name">${displayName}</span>
            <span>
              ${en.broken ? '<span class="broken-tag">BREAK! ×1.8</span> ' : ''}
              ${idx === this.selectedEnemyIdx && en.hp > 0 ? '<span class="target-tag">锁定</span> ' : ''}
              <span class="el-tag ${el.css}">${el.name}</span>
            </span>
          </div>
          <div class="stage-bar-hp"><div class="stage-bar-hp-fill" style="width:${hpPct}%"></div><span>${en.hp}/${en.maxHp}</span></div>
          <div class="stage-bar-posture" title="架势值归零将触发【BREAK 破防失衡】，承受 1.8 倍伤害并跳过反击！">
            <div class="stage-bar-posture-fill" style="width:${posPct}%"></div>
            <span>${en.broken ? '★ 架势已破' : `架势 ${en.posture}`}</span>
          </div>
        </div>
        <div class="stage-enemy-body">
          <div class="stage-enemy-halo"></div>
          <div class="stage-enemy-shadow"></div>
          <img class="${spriteCls}" src="${en.sprite}" alt="${en.name}" />
        </div>
      `;

      unit.addEventListener('click', () => {
        if (en.hp <= 0 || this.busy || this.ended) return;
        this.selectedEnemyIdx = idx;
        audio.playClick();
        this.renderStage();
        this.renderDock();
      });

      this.els.enemies.appendChild(unit);
    });
  }

  /** 渲染 3D 透视青石板擂台左侧的我方 32-bit 像素小人阶梯阵型 */
  renderPartySprites() {
    if (!this.els.partySprites) return;
    const state = this.cb.getState();
    const nextNeededEl = this.comboState ? ELEMENTS[this.comboState.lastElement]?.next : null;

    // 排序：苏妙瑞居最前排 C 位，其余同行男主按队伍顺序阶梯列阵
    const orderedIds = ['jinli', ...state.partyIds.filter(id => id !== 'jinli')];
    this.els.partySprites.innerHTML = '';

    orderedIds.forEach((uid, slotIdx) => {
      const u = state.units[uid];
      const tpl = CHARACTER_TEMPLATES[uid];
      if (!u || !tpl) return;
      const el = ELEMENTS[tpl.element];
      const isHero = uid === 'jinli';
      const used = !isHero && this.usedAllyThisRound.has(uid);
      const canCombo = !used && u.hp > 0 && nextNeededEl === tpl.element && this.comboState?.targetIdx === this.selectedEnemyIdx;

      const wrap = document.createElement('div');
      wrap.className = `stage-pixel-unit slot-${slotIdx} ${isHero ? 'is-hero' : 'is-ally'} ${canCombo ? 'combo-glow-unit' : ''} ${u.hp <= 0 ? 'dead' : ''} ${used ? 'acted' : ''}`;
      wrap.dataset.unitId = uid;
      wrap.style.setProperty('--el-color', el.color);
      wrap.style.animationDelay = `${(slotIdx * 0.24).toFixed(2)}s`;

      wrap.innerHTML = `
        ${canCombo ? '<span class="pixel-unit-combo-badge">连携!</span>' : ''}
        <div class="pixel-unit-shadow"></div>
        <img class="pixel-unit-img pixel-art" src="${tpl.pixelSprite || tpl.sprite}" alt="${tpl.name}" />
        <span class="pixel-unit-name">${tpl.name}</span>
      `;

      // 点击左侧像素小人也可直接出招/发动男主连携
      if (!isHero) {
        wrap.title = `轻触 ${tpl.name} 像素侠客，发动 32-bit 像素 Cut-in 援护！`;
        wrap.addEventListener('click', () => {
          if (this.busy || this.ended || used || u.hp <= 0) return;
          this.triggerAllyAssist(uid);
        });
      }

      this.els.partySprites.appendChild(wrap);
    });
  }

  /** 让指定我方 32-bit 像素小人向右闪电突进挥斩并带像素残影 */
  triggerPartyDash(unitId) {
    const el = this.els.partySprites?.querySelector(`[data-unit-id="${unitId}"]`);
    if (!el) return;
    el.classList.remove('sprite-dashing');
    void el.offsetWidth;
    el.classList.add('sprite-dashing');
    this.schedule(() => el.classList.remove('sprite-dashing'), 620);
  }

  /** 切换苏妙瑞像素小人见切举剑架势 */
  setHeroGuardPose(active) {
    const el = this.els.partySprites?.querySelector('[data-unit-id="jinli"]');
    if (!el) return;
    el.classList.toggle('sprite-guard', !!active);
  }

  /** 像素小人受击闪红后仰反馈 */
  triggerPartyHurt(unitId = 'jinli') {
    const el = this.els.partySprites?.querySelector(`[data-unit-id="${unitId}"]`);
    if (!el) return;
    el.classList.remove('sprite-hurt');
    void el.offsetWidth;
    el.classList.add('sprite-hurt');
    this.schedule(() => el.classList.remove('sprite-hurt'), 420);
  }

  /** 渲染底部操作台：女主苏妙瑞主招 + 右侧同行男主五行连携玉盘 */
  renderDock() {
    const state = this.cb.getState();
    const hero = state.units.jinli;
    const heroSt = getComputedStats(state, 'jinli');
    const heroAlive = hero.hp > 0;

    this.els.dockHpFill.style.width = `${Math.max(0, Math.round((hero.hp / heroSt.maxHp) * 100))}%`;
    this.els.dockHpText.textContent = `${hero.hp}/${heroSt.maxHp}`;
    this.els.dockMpFill.style.width = `${Math.max(0, Math.round((hero.mp / heroSt.maxMp) * 100))}%`;
    this.els.dockMpText.textContent = `气 ${hero.mp}/${heroSt.maxMp}`;

    const nextNeededEl = this.comboState ? ELEMENTS[this.comboState.lastElement]?.next : null;
    const heroCanCombo = nextNeededEl === 'earth' && this.comboState?.targetIdx === this.selectedEnemyIdx;

    this.els.actorName.textContent = `苏妙瑞（剩余 ${this.actionsLeft} 招）`;
    if (heroCanCombo) {
      this.els.actorHint.innerHTML = `<strong style="color:#ffe8a3">🔥 苏妙瑞（土）出招将触发【${CN_NUM[Math.min(5, this.comboState.count + 1)]}连击】！</strong>`;
    } else if (nextNeededEl) {
      this.els.actorHint.innerHTML = `点击右侧发光的【${ELEMENTS[nextNeededEl].name}】男主玉盘衔接五行 Cut-in！`;
    } else {
      this.els.actorHint.textContent = '先破锋出招，再按【木→火→土→金→水】点亮男主玉盘连斩！';
    }

    // 左侧 3 个核心大按钮
    this.els.cmdButtons.innerHTML = '';
    this.els.subDrawer.classList.add('hidden');
    this.els.subDrawer.innerHTML = '';

    const btnStrike = document.createElement('button');
    btnStrike.className = `cmd-btn primary-strike ${heroCanCombo ? 'combo-glow' : ''}`;
    btnStrike.disabled = this.busy || !heroAlive;
    btnStrike.innerHTML = heroCanCombo ? '🔥 破锋连携 · 太极掌' : '⚔ 气韵破锋斩';
    btnStrike.addEventListener('click', () => this.triggerHeroAction('jinli', SKILLS.taichi_fist, true));
    this.els.cmdButtons.appendChild(btnStrike);

    const btnSkill = document.createElement('button');
    btnSkill.className = 'cmd-btn';
    btnSkill.disabled = this.busy || !heroAlive;
    btnSkill.textContent = '✨ 绝学奇术';
    btnSkill.addEventListener('click', () => {
      if (this.busy) return;
      audio.playClick();
      const opts = hero.skills.map(sid => SKILLS[sid]).filter(Boolean).map(sk => ({
        label: `${sk.name}（耗气 ${sk.mpCost}）`,
        disabled: hero.mp < sk.mpCost,
        onClick: () => this.triggerHeroAction('jinli', sk, sk.type !== 'heal')
      }));
      this.openSubDrawer(opts);
    });
    this.els.cmdButtons.appendChild(btnSkill);

    const btnItem = document.createElement('button');
    btnItem.className = 'cmd-btn';
    btnItem.disabled = this.busy;
    btnItem.textContent = '📜 丹药符箓';
    btnItem.addEventListener('click', () => {
      if (this.busy) return;
      audio.playClick();
      const consumables = Object.entries(state.inventory)
        .filter(([id, cnt]) => cnt > 0 && (ITEMS[id]?.category === 'heal' || ITEMS[id]?.category === 'talisman'));
      if (consumables.length === 0) {
        this.cb.showToast('行囊中暂无可用丹药或符箓！');
        return;
      }
      this.openSubDrawer(consumables.map(([id, cnt]) => ({
        label: `${ITEMS[id].name} ×${cnt}`,
        disabled: false,
        onClick: () => this.useConsumable(id)
      })));
    });
    this.els.cmdButtons.appendChild(btnItem);

    // 右侧同行男主五行连携玉盘
    this.els.allyOrbs.innerHTML = '';
    const allies = state.partyIds.filter(id => id !== 'jinli');
    allies.forEach(aid => {
      const u = state.units[aid];
      const tpl = CHARACTER_TEMPLATES[aid];
      const st = getComputedStats(state, aid);
      const el = ELEMENTS[tpl.element];
      const used = this.usedAllyThisRound.has(aid);
      const canCombo = !used && u.hp > 0 && nextNeededEl === tpl.element && this.comboState?.targetIdx === this.selectedEnemyIdx;

      const orb = document.createElement('button');
      orb.className = `ally-orb ${canCombo ? 'combo-ready' : ''} ${used ? 'used' : ''} ${u.hp <= 0 ? 'dead' : ''}`;
      orb.disabled = this.busy || used || u.hp <= 0;
      orb.title = `${tpl.name}（${el.name}）· 血${u.hp}/${st.maxHp} 气${u.mp}/${st.maxMp} · 点击发动全屏 Cut-in 援护`;
      orb.innerHTML = `
        <div class="ally-orb-ring" style="border-color:${el.color}">
          <img src="${tpl.sprite}" alt="${tpl.name}" />
          <span class="orb-el-dot ${el.css}">${el.name}</span>
          ${canCombo ? '<span class="orb-combo-tag">连携!</span>' : ''}
        </div>
        <span class="ally-orb-name">${tpl.name}</span>
        <div class="orb-hp-mini"><div style="width:${Math.round((u.hp / st.maxHp) * 100)}%"></div></div>
      `;

      orb.addEventListener('click', () => {
        if (this.busy || used || u.hp <= 0) return;
        this.triggerAllyAssist(aid);
      });

      this.els.allyOrbs.appendChild(orb);
    });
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

  lockControls(msg) {
    this.busy = true;
    this.els.subDrawer.classList.add('hidden');
    this.els.cmdButtons.querySelectorAll('button').forEach(b => { b.disabled = true; });
    this.els.allyOrbs.querySelectorAll('button').forEach(b => { b.disabled = true; });
    if (msg) this.els.actorHint.textContent = msg;
  }

  /** 女主苏妙瑞出招（触发气韵破锋斩 QTE！） */
  triggerHeroAction(unitId, skill, useQte = true) {
    if (this.busy || this.ended) return;
    const state = this.cb.getState();
    const u = state.units[unitId];
    if (skill.mpCost && u.mp < skill.mpCost) {
      this.cb.showToast('真气不足！');
      return;
    }
    this.lockControls('⚡ 准备破锋落刃！');
    audio.playClick();

    if (skill.type === 'heal') {
      u.mp = Math.max(0, u.mp - (skill.mpCost || 0));
      this.executeHealSkill(unitId, skill);
      return;
    }

    if (!useQte || this.easyMode) {
      // 轻松模式直接自动完美破锋
      this.executeStrikeImpact(unitId, skill, 'perfect', false);
      return;
    }

    this.startQteSlash(skill.name, (grade) => {
      this.executeStrikeImpact(unitId, skill, grade, false);
    });
  }

  /** 同行男主出招（全屏斜切 Cut-in 登场 + 招牌绝技或回春治疗！） */
  triggerAllyAssist(allyId) {
    if (this.busy || this.ended) return;
    const state = this.cb.getState();
    const u = state.units[allyId];
    const tpl = CHARACTER_TEMPLATES[allyId];
    this.usedAllyThisRound.add(allyId);
    this.lockControls(`✦ ${tpl.name} 闪身连携入阵！`);

    // 决定男主施展的技能：若温素衡且女主血量低于 65% 且真气够，优先回春；否则施展招牌强力技或普攻
    const hero = state.units.jinli;
    const heroMax = getComputedStats(state, 'jinli').maxHp;
    let chosenSkill = SKILLS[u.row === 'front' ? tpl.basicPhys : tpl.basicMagic];

    if (allyId === 'suheng' && hero.hp < heroMax * 0.65 && u.mp >= SKILLS.herb_heal.mpCost) {
      chosenSkill = SKILLS.herb_heal;
    } else {
      const sigSkillId = u.skills.find(sid => SKILLS[sid] && SKILLS[sid].type !== 'heal' && u.mp >= SKILLS[sid].mpCost);
      if (sigSkillId) chosenSkill = SKILLS[sigSkillId];
    }

    const nextNeededEl = this.comboState ? ELEMENTS[this.comboState.lastElement]?.next : null;
    const isCombo = nextNeededEl === tpl.element && this.comboState?.targetIdx === this.selectedEnemyIdx;

    this.playCutIn(allyId, isCombo ? '五行相生 · 绝技连携' : `${tpl.title.split('·')[0].trim()} · 援护出鞘`, () => {
      if (chosenSkill.type === 'heal') {
        u.mp = Math.max(0, u.mp - (chosenSkill.mpCost || 0));
        this.executeHealSkill(allyId, chosenSkill);
      } else if (this.easyMode) {
        this.executeStrikeImpact(allyId, chosenSkill, 'perfect', true);
      } else {
        this.startQteSlash(`${tpl.name} · ${chosenSkill.name}`, (grade) => {
          this.executeStrikeImpact(allyId, chosenSkill, grade, true);
        });
      }
    });
  }

  /** 全屏斜切 Cut-in 必杀特写动画（约 720ms 干净利落） */
  playCutIn(charId, tagText, onDone) {
    const tpl = CHARACTER_TEMPLATES[charId];
    const quotes = CUTIN_QUOTES[charId] || ['看招！'];
    const quote = quotes[Math.floor(Math.random() * quotes.length)];

    this.els.cutinSprite.src = tpl.sprite;
    this.els.cutinTag.textContent = tagText;
    this.els.cutinName.textContent = tpl.name;
    this.els.cutinQuote.textContent = `“${quote}”`;
    this.els.cutinBanner.classList.remove('hidden');
    audio.playCutIn();

    this.schedule(() => {
      this.els.cutinBanner.classList.add('hidden');
      if (onDone) onDone();
    }, 760);
  }

  /** 交互演武 ①：气韵破锋斩 QTE 节奏条（60fps 光标滑动，极高响应度） */
  startQteSlash(skillName, onResult) {
    this.els.qteTitle.textContent = `⚔ ${skillName} · 金域落刃破锋！`;
    this.els.qteOverlay.classList.remove('hidden');

    const startTime = performance.now();
    const duration = 1050; // 1.05 秒单程扫过，节奏明快且不刁难玩家

    const state = { pos: 0, onResult, raf: null };
    this.activeQte = state;

    const tick = (now) => {
      if (this.activeQte !== state || this.ended) return;
      const t = Math.min(1, (now - startTime) / duration);
      state.pos = t;
      this.els.qteCursor.style.left = `${(t * 100).toFixed(1)}%`;
      if (t >= 1) {
        this.resolveQteStrike(true);
        return;
      }
      state.raf = requestAnimationFrame(tick);
    };
    state.raf = requestAnimationFrame(tick);
  }

  resolveQteStrike(timedOut = false) {
    const qte = this.activeQte;
    if (!qte) return;
    if (qte.raf) cancelAnimationFrame(qte.raf);
    this.activeQte = null;
    this.els.qteOverlay.classList.add('hidden');

    let grade = 'miss';
    if (!timedOut) {
      const dist = Math.abs(qte.pos - 0.52); // 金色核心在 44%~60%，良区在 30%~74%
      if (dist <= 0.10) grade = 'perfect';
      else if (dist <= 0.24) grade = 'good';
    }
    qte.onResult(grade);
  }

  /** 核心打击结算：飞身进招剪影 + 65ms 商业动作顿帧 + 刀光闪白 + 架势破防 + 暴击大字 */
  executeStrikeImpact(unitId, skill, grade = 'good', isCutInAlly = false) {
    if (this.ended) return;
    const state = this.cb.getState();
    const u = state.units[unitId];
    const tpl = CHARACTER_TEMPLATES[unitId];
    const st = getComputedStats(state, unitId);
    u.mp = Math.max(0, u.mp - (skill.mpCost || 0));

    // 驱动 3D 擂台左侧对应的 32-bit 像素小人闪电突进挥斩！
    this.triggerPartyDash(unitId);

    this.ensureValidTarget();
    const targetIndices = skill.targetAll
      ? this.enemies.map((e, i) => (e.hp > 0 ? i : -1)).filter(i => i >= 0)
      : [this.selectedEnemyIdx];

    // 五行相生连击判定
    let comboTriggered = 1;
    if (!skill.targetAll && targetIndices.length === 1) {
      comboTriggered = this.advanceCombo(tpl.element, targetIndices[0]);
    } else {
      this.comboState = null;
      this.highlightRing(null);
    }

    const isPerfect = grade === 'perfect';
    const gradeMult = isPerfect ? 1.45 : grade === 'good' ? 1.05 : 0.72;
    const comboMult = COMBO_MULTIPLIERS[comboTriggered] || 1.0;
    // 好感度战斗羁绊加成（最高 +25% 伤害）
    const aff = state.affinity[unitId] || 0;
    const bondMult = 1 + Math.min(0.25, aff * 0.004);

    // 触发 65ms 顿帧（Hitstop）与震撼音效
    if (isPerfect || comboTriggered >= 2) {
      this.triggerHitstop(70);
    }
    if (comboTriggered >= 2) audio.playCombo(comboTriggered);
    audio.playSlash(isPerfect);

    const summaryLogs = [];
    let anyBrokenNow = false;

    targetIndices.forEach(eIdx => {
      const en = this.enemies[eIdx];
      const baseAtk = skill.type === 'phys' ? st.atk : st.mag;
      let raw = (baseAtk * 1.9 - en.def * 0.5) * skill.power;
      raw = Math.max(14, raw * (0.95 + Math.random() * 0.12));

      const breakMult = en.broken ? 1.8 : 1.0;
      const isCrit = isPerfect || Math.random() < (0.1 + (skill.critBonus || 0));
      const finalDmg = Math.max(12, Math.round(raw * gradeMult * comboMult * breakMult * bondMult * (isCrit ? 1.25 : 1)));

      en.hp = Math.max(0, en.hp - finalDmg);

      // 削减敌方架势值（完美破锋与连击削盾极强）
      const postureDmg = Math.round((isPerfect ? 38 : grade === 'good' ? 22 : 10) * (comboTriggered >= 2 ? 1.35 : 1));
      if (!en.broken && en.hp > 0) {
        en.posture = Math.max(0, en.posture - postureDmg);
        if (en.posture === 0) {
          en.broken = true;
          anyBrokenNow = true;
        }
      }

      const sel = `[data-enemy-idx="${eIdx}"] .stage-enemy-body`;
      this.vfx.slashImpact(sel, tpl.element, isPerfect, comboTriggered);
      this.triggerEnemyHitVisual(eIdx, isPerfect || comboTriggered >= 2);
      const tag = isPerfect ? '破锋! ' : isCrit ? '会心 ' : '';
      this.spawnStageFloat(eIdx, `${tag}-${finalDmg}`, isPerfect || comboTriggered >= 2 ? 'mega' : '');

      if (anyBrokenNow) {
        this.vfx.breakBurst(sel);
        audio.playBreak();
        this.spawnStageFloat(eIdx, '★ 破防失衡！', 'break');
      }

      summaryLogs.push(`${en.name} -${finalDmg}`);
    });

    if (isPerfect || comboTriggered >= 2 || anyBrokenNow) {
      this.triggerScreenShake(isPerfect || anyBrokenNow);
    }

    const gradeWord = isPerfect ? '⚡【完美破锋】' : grade === 'good' ? '✦【利落命中】' : '【擦锋掠过】';
    const comboWord = comboTriggered >= 2 ? `🔥${CN_NUM[comboTriggered]}连击(×${comboMult.toFixed(2)}) ` : '';
    this.setTicker(`${gradeWord} ${comboWord}${tpl.name}施展【${skill.name}】→ ${summaryLogs.join('，')}${anyBrokenNow ? '，强敌架势崩碎！' : '！'}`, isPerfect || comboTriggered >= 2 ? 'combo' : '');

    // 更新舞台血条
    this.renderStage();

    this.schedule(() => {
      this.els.heroDash.classList.add('hidden');
      this.afterPlayerAction();
    }, 640);
  }

  executeHealSkill(unitId, skill) {
    const state = this.cb.getState();
    const tpl = CHARACTER_TEMPLATES[unitId];
    const st = getComputedStats(state, unitId);
    const targets = skill.targetAll
      ? state.partyIds.filter(id => state.units[id].hp > 0)
      : ['jinli', ...state.partyIds.filter(id => id !== 'jinli')].filter(id => state.units[id].hp > 0).slice(0, 2);

    audio.playHeal();
    this.vfx.healGlow('#dock-hero-avatar');
    let healedVal = 0;
    targets.forEach(tid => {
      const tu = state.units[tid];
      const tst = getComputedStats(state, tid);
      const amt = Math.round(st.mag * skill.power + 32);
      tu.hp = Math.min(tst.maxHp, tu.hp + amt);
      healedVal = amt;
    });

    this.setTicker(`💚 ${tpl.name} 施展【${skill.name}】，温润灵光恢复同伴气血 +${healedVal}！`, 'combo');
    this.renderDock();
    this.schedule(() => this.afterPlayerAction(), 560);
  }

  useConsumable(itemId) {
    if (this.busy || this.ended) return;
    const state = this.cb.getState();
    const item = ITEMS[itemId];
    if (!item || !state.inventory[itemId] || state.inventory[itemId] <= 0) return;
    state.inventory[itemId]--;
    this.lockControls(`📜 祭出【${item.name}】！`);

    if (item.category === 'heal') {
      audio.playHeal();
      this.vfx.healGlow('#dock-hero-avatar');
      state.partyIds.forEach(id => {
        const u = state.units[id];
        if (u.hp <= 0) return;
        const st = getComputedStats(state, id);
        if (item.hp) u.hp = Math.min(st.maxHp, u.hp + item.hp);
        if (item.mp) u.mp = Math.min(st.maxMp, u.mp + item.mp);
      });
      this.setTicker(`💚 饮下【${item.name}】，我方全员精气神大振！`, 'combo');
      this.renderDock();
      this.schedule(() => this.afterPlayerAction(), 560);
      return;
    }

    // 一次性强力符箓
    this.ensureValidTarget();
    const targets = item.targetAll
      ? this.enemies.map((e, i) => (e.hp > 0 ? i : -1)).filter(i => i >= 0)
      : [this.selectedEnemyIdx];

    audio.playSlash(true);
    this.triggerHitstop(65);
    this.triggerScreenShake(true);
    targets.forEach(eIdx => {
      const en = this.enemies[eIdx];
      const dmg = Math.max(40, Math.round(item.power * (en.broken ? 1.5 : 1.0)));
      en.hp = Math.max(0, en.hp - dmg);
      en.posture = Math.max(0, en.posture - 30);
      this.vfx.slashImpact(`[data-enemy-idx="${eIdx}"] .stage-enemy-body`, item.element || 'fire', true, 3);
      this.triggerEnemyHitVisual(eIdx, true);
      this.spawnStageFloat(eIdx, `符箓 -${dmg}`, 'mega');
    });
    this.setTicker(`🔥 祭出绝品【${item.name}】，灵符轰鸣重创敌阵！`, 'combo');
    this.renderStage();
    this.schedule(() => this.afterPlayerAction(), 640);
  }

  afterPlayerAction() {
    if (this.ended || this.checkBattleEnd()) return;
    this.actionsLeft--;
    if (this.actionsLeft > 0) {
      this.busy = false;
      this.renderStage();
      this.renderDock();
      return;
    }
    // 我方连斩回合结束 → 进入敌方反击（触发【危】见切弹反或【雅斗破阵】！）
    this.startEnemyPhase();
  }

  startEnemyPhase() {
    if (this.ended || this.checkBattleEnd()) return;
    const aliveEnemies = this.enemies.map((e, i) => ({ en: e, idx: i })).filter(x => x.en.hp > 0);
    if (aliveEnemies.length === 0) return;

    this.lockControls('⚠ 敌方伺机反击！准备【见切弹反】！');

    const runEnemySeq = (seqIdx) => {
      if (this.ended || this.checkBattleEnd()) return;
      if (seqIdx >= aliveEnemies.length) {
        this.round++;
        this.startPlayerPhase();
        return;
      }

      const { en, idx } = aliveEnemies[seqIdx];
      if (en.hp <= 0) {
        runEnemySeq(seqIdx + 1);
        return;
      }

      // 破防状态的敌人本回合跳过攻击并恢复一半架势
      if (en.broken) {
        en.broken = false;
        en.posture = Math.round(en.maxPosture * 0.65);
        this.setTicker(`★ ${en.name} 仍在破防硬直中，无法出手！趁势追击！`, 'combo');
        this.renderStage();
        this.schedule(() => runEnemySeq(seqIdx + 1), 650);
        return;
      }

      // 强敌 / Boss 血量低于 70% 时触发一次【雅斗 · 破阵拆招】（致敬《江南才子唐伯虎》！）
      if (!en.duelTriggered && (en.isBoss || en.maxHp >= 150) && en.hp <= en.maxHp * 0.72) {
        en.duelTriggered = true;
        this.startWittyDuel(idx, () => runEnemySeq(seqIdx + 1));
        return;
      }

      // 普通/重击出手 → 弹出红色【危】收缩光环，玩家亲自【见切弹反】！
      this.startParryWindow(idx, () => runEnemySeq(seqIdx + 1));
    };

    this.schedule(() => runEnemySeq(0), 420);
  }

  /** 交互演武 ②：敌方攻击【危】见切弹反光环 */
  startParryWindow(enemyIdx, onDone) {
    const en = this.enemies[enemyIdx];
    const enemyEl = document.querySelector(`[data-enemy-idx="${enemyIdx}"]`);
    if (enemyEl) enemyEl.classList.add('enemy-charging');
    this.setHeroGuardPose(true);
    audio.playWarn();
    this.setTicker(`⚠ 【危】${en.name} 杀招袭来！红环贴合金圈瞬间轻触 / 按空格【见切弹反】！`, 'warn');

    if (this.easyMode) {
      this.schedule(() => {
        if (enemyEl) enemyEl.classList.remove('enemy-charging');
        this.setHeroGuardPose(false);
        this.applyParryOutcome(enemyIdx, 'perfect', onDone);
      }, 480);
      return;
    }

    this.els.parryOverlay.classList.remove('hidden');
    const startTime = performance.now();
    const duration = 1150;
    const state = { progress: 0, enemyIdx, onDone, raf: null };
    this.activeParry = state;

    const tick = (now) => {
      if (this.activeParry !== state || this.ended) return;
      const p = Math.min(1, (now - startTime) / duration);
      state.progress = p;
      // 外环从 scale 2.35 收缩到 0.72（最佳弹反金圈在 p = 0.68 ~ 0.90）
      const scale = 2.35 - p * 1.63;
      this.els.parryRingOuter.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      if (p >= 1) {
        this.resolveParryPress(true);
        return;
      }
      state.raf = requestAnimationFrame(tick);
    };
    state.raf = requestAnimationFrame(tick);
  }

  resolveParryPress(missed = false) {
    const st = this.activeParry;
    if (!st) return;
    if (st.raf) cancelAnimationFrame(st.raf);
    this.activeParry = null;
    this.els.parryOverlay.classList.add('hidden');
    this.setHeroGuardPose(false);

    const enemyEl = document.querySelector(`[data-enemy-idx="${st.enemyIdx}"]`);
    if (enemyEl) enemyEl.classList.remove('enemy-charging');

    let result = 'hit';
    if (!missed) {
      if (st.progress >= 0.64 && st.progress <= 0.94) result = 'perfect';
      else if (st.progress >= 0.40) result = 'block';
    }
    this.applyParryOutcome(st.enemyIdx, result, st.onDone);
  }

  applyParryOutcome(enemyIdx, result, onDone) {
    if (this.ended) return;
    const state = this.cb.getState();
    const en = this.enemies[enemyIdx];
    const hero = state.units.jinli;
    const heroSt = getComputedStats(state, 'jinli');
    const enemySel = `[data-enemy-idx="${enemyIdx}"] .stage-enemy-body`;
    const heroPixelSel = '[data-unit-id="jinli"] .pixel-unit-img';

    if (result === 'perfect') {
      // ⚡ 完美见切弹反！苏妙瑞像素小人瞬间迎刃弹开并迸发像素火花
      audio.playParry();
      this.triggerHitstop(70);
      this.triggerPartyDash('jinli');
      this.vfx.parrySparks(enemySel);
      this.triggerScreenShake(true);

      // 反震敌方巨额架势 + 回复女主真气
      const counterPosture = 42;
      en.posture = Math.max(0, en.posture - counterPosture);
      hero.mp = Math.min(heroSt.maxMp, hero.mp + 10);
      this.spawnStageFloat(enemyIdx, '⚡ 见切弹反！', 'parry');

      if (en.posture === 0 && !en.broken) {
        en.broken = true;
        this.vfx.breakBurst(enemySel);
        audio.playBreak();
        this.spawnStageFloat(enemyIdx, '★ 反震破防！', 'break');
      }

      // 挑选一位同行最高好感的男主发动【护花反击 Cut-in】！
      const aliveAllies = state.partyIds.filter(id => id !== 'jinli' && state.units[id].hp > 0);
      if (aliveAllies.length > 0 && en.hp > 0) {
        aliveAllies.sort((a, b) => (state.affinity[b] || 0) - (state.affinity[a] || 0));
        const saviorId = aliveAllies[0];
        const sTpl = CHARACTER_TEMPLATES[saviorId];
        const sSt = getComputedStats(state, saviorId);
        const counterDmg = Math.max(24, Math.round(Math.max(sSt.atk, sSt.mag) * 1.45));

        this.setTicker(`⚡【完美见切！】叮锵火星四溅，零伤弹开 ${en.name}！${sTpl.name} 闪身护花反击！`, 'combo');
        this.renderStage();
        this.renderDock();

        this.playCutIn(saviorId, '见切护花 · 反击斩', () => {
          en.hp = Math.max(0, en.hp - counterDmg);
          audio.playSlash(true);
          this.triggerPartyDash(saviorId);
          this.vfx.slashImpact(enemySel, sTpl.element, true, 2);
          this.triggerEnemyHitVisual(enemyIdx, true);
          this.spawnStageFloat(enemyIdx, `护花 -${counterDmg}`, 'mega');
          this.setTicker(`♥ ${sTpl.name} 护花反击命中 ${en.name}（-${counterDmg}），真气 +10！`, 'combo');
          this.renderStage();
          this.schedule(onDone, 580);
        });
        return;
      }

      this.setTicker(`⚡【完美见切！】零伤弹开 ${en.name}，反震削减架势并回气 +10！`, 'combo');
      this.renderStage();
      this.renderDock();
      this.schedule(onDone, 620);
      return;
    }

    // 格挡或正面承伤
    const atkVal = en.usesMagic ? en.mag : en.atk;
    let dmg = Math.max(8, Math.round((atkVal * 1.42 - heroSt.def * 0.55) * (0.92 + Math.random() * 0.16)));
    if (result === 'block') {
      dmg = Math.max(4, Math.round(dmg * 0.38));
      audio.playClick();
      this.vfx.parrySparks(heroPixelSel);
      this.setTicker(`🛡【稳健格挡】化去大半力道，苏妙瑞仅受 ${dmg} 点轻伤！`, '');
    } else {
      audio.playHit();
      this.triggerPartyHurt('jinli');
      this.triggerScreenShake(false);
      // 敌方重击打断我方连击
      this.comboState = null;
      this.highlightRing(null);
      this.setTicker(`⚠ ${en.name} 攻势命中苏妙瑞，造成 ${dmg} 点伤害！`, 'warn');
    }

    hero.hp = Math.max(0, hero.hp - dmg);
    // 轻微溅射一位随机同行男主以体现小队并肩作战
    const allies = state.partyIds.filter(id => id !== 'jinli' && state.units[id].hp > 0);
    if (result === 'hit' && allies.length > 0) {
      const aid = allies[Math.floor(Math.random() * allies.length)];
      state.units[aid].hp = Math.max(1, state.units[aid].hp - Math.round(dmg * 0.45));
    }

    this.renderDock();
    this.schedule(onDone, 620);
  }

  /** 交互演武 ③：致敬《江南才子唐伯虎》【雅斗 · 破阵拆招】 */
  startWittyDuel(enemyIdx, onDone) {
    const en = this.enemies[enemyIdx];
    const riddle = DUEL_RIDDLES[Math.floor(Math.random() * DUEL_RIDDLES.length)];
    audio.playWarn();

    this.els.duelPrompt.textContent = `【${en.name}】${riddle.prompt}`;
    this.els.duelChoices.innerHTML = '';
    this.els.duelOverlay.classList.remove('hidden');

    const startTime = performance.now();
    const limit = 6500;
    const state = { raf: null, done: false };
    this.activeDuel = state;

    const finishDuel = (success) => {
      if (state.done) return;
      state.done = true;
      if (state.raf) cancelAnimationFrame(state.raf);
      this.activeDuel = null;
      this.els.duelOverlay.classList.add('hidden');

      const enemySel = `[data-enemy-idx="${enemyIdx}"] .stage-enemy-body`;
      if (success) {
        audio.playBreak();
        this.triggerHitstop(75);
        this.triggerScreenShake(true);
        this.vfx.breakBurst(enemySel);
        const dmg = Math.round(en.maxHp * 0.22);
        en.hp = Math.max(0, en.hp - dmg);
        en.posture = 0;
        en.broken = true;
        this.spawnStageFloat(enemyIdx, `✦ 破阵 -${dmg}`, 'break');
        this.setTicker(`✦【雅斗破阵成功！】一语道破 ${en.name} 阵眼，炸碎杀招并直接破防（-${dmg}）！`, 'combo');
        this.renderStage();
      } else {
        this.applyParryOutcome(enemyIdx, 'hit', onDone);
        return;
      }
      this.schedule(onDone, 780);
    };

    riddle.choices.forEach(ch => {
      const btn = document.createElement('button');
      btn.className = 'duel-choice-btn';
      btn.textContent = ch.label;
      btn.addEventListener('click', () => finishDuel(ch.correct));
      this.els.duelChoices.appendChild(btn);
    });

    const tick = (now) => {
      if (this.activeDuel !== state || this.ended) return;
      const pct = Math.max(0, 1 - (now - startTime) / limit);
      this.els.duelTimerFill.style.width = `${(pct * 100).toFixed(1)}%`;
      if (pct <= 0) {
        finishDuel(this.easyMode);
        return;
      }
      state.raf = requestAnimationFrame(tick);
    };
    state.raf = requestAnimationFrame(tick);
  }

  /** 推进五行相生连击并展示书法铭文横幅 */
  advanceCombo(element, targetIdx) {
    if (!element || element === 'none') {
      this.comboState = null;
      this.highlightRing(null);
      return 1;
    }

    if (this.comboState && this.comboState.targetIdx === targetIdx) {
      const needed = ELEMENTS[this.comboState.lastElement]?.next;
      if (needed === element) {
        this.comboState.count = Math.min(5, this.comboState.count + 1);
        this.comboState.lastElement = element;
        this.highlightRing(element);
        this.showComboBanner(this.comboState.count, element);
        return this.comboState.count;
      }
    }

    this.comboState = { targetIdx, lastElement: element, count: 1 };
    this.highlightRing(element);
    return 1;
  }

  showComboBanner(count, element) {
    const mult = COMBO_MULTIPLIERS[count] || 1.0;
    const phrase = ELEMENTS[element]?.comboPhrase || '五行相生';
    this.els.comboCount.textContent = `${CN_NUM[count] || count}连 · ${phrase}`;
    this.els.comboDesc.textContent = `五行相生共鸣 · 伤害 ×${mult.toFixed(2)}`;
    this.els.comboBanner.classList.remove('hidden');
    this.els.comboBanner.classList.remove('pop');
    void this.els.comboBanner.offsetWidth;
    this.els.comboBanner.classList.add('pop');
    this.schedule(() => this.els.comboBanner.classList.add('hidden'), 1450);
  }

  highlightRing(activeElement) {
    document.querySelectorAll('.ring-chain .el-tag').forEach(tag => {
      tag.classList.toggle('ring-active', tag.dataset.el === activeElement);
    });
  }

  /** 65ms 商业动作游戏顿帧（Hitstop） */
  triggerHitstop(ms = 65) {
    if (!this.els.arena) return;
    this.els.arena.classList.add('hitstop');
    setTimeout(() => {
      this.els.arena?.classList.remove('hitstop');
    }, ms);
  }

  triggerEnemyHitVisual(eIdx, heavy = false) {
    const el = document.querySelector(`[data-enemy-idx="${eIdx}"] .stage-enemy-body`);
    if (!el) return;
    el.classList.remove('enemy-hit-light', 'enemy-hit-heavy');
    void el.offsetWidth;
    el.classList.add(heavy ? 'enemy-hit-heavy' : 'enemy-hit-light');
  }

  spawnStageFloat(eIdx, text, cls = '') {
    const anchor = document.querySelector(`[data-enemy-idx="${eIdx}"] .stage-enemy-body`);
    if (!anchor) return;
    const span = document.createElement('span');
    span.className = `dmg-float ${cls}`;
    span.textContent = text;
    anchor.appendChild(span);
    setTimeout(() => span.remove(), 1050);
  }

  triggerScreenShake(heavy = false) {
    if (!this.els.arena) return;
    this.els.arena.classList.remove('stage-shake', 'stage-shake-heavy');
    void this.els.arena.offsetWidth;
    this.els.arena.classList.add(heavy ? 'stage-shake-heavy' : 'stage-shake');
  }

  checkBattleEnd() {
    if (this.ended) return true;
    const state = this.cb.getState();
    const allEnemiesDead = this.enemies.every(e => e.hp <= 0);
    const heroDead = state.units.jinli.hp <= 0;

    if (allEnemiesDead) {
      this.ended = true;
      this.busy = true;
      this.clearAllTimers();
      this.hideAllOverlays();
      audio.playLevelUp();

      const totalExp = this.enemies.reduce((s, e) => s + e.exp, 0);
      const totalGold = this.enemies.reduce((s, e) => s + e.gold, 0);
      state.gold += totalGold;
      const readyNow = applyBattleExp(state, totalExp);

      this.setTicker(`🎉 胜负已分！获银两 ${totalGold} 两、历练经验 ${totalExp} 点！`, 'combo');
      this.cb.showToast(`🎉 酣战凯旋！获 ${totalGold} 两银两，全队经验 +${totalExp}！`, 'gold');
      if (readyNow.length > 0) {
        setTimeout(() => {
          this.cb.showToast(`★ ${readyNow.map(id => CHARACTER_TEMPLATES[id].name).join('、')} 经验已满，回归云客栈投宿即可升级！`, 'gold');
        }, 700);
      }

      const finishCb = this.onFinish;
      this.onFinish = null;
      setTimeout(() => {
        if (finishCb) finishCb({ won: true, totalExp, totalGold });
      }, 1250);
      return true;
    }

    if (heroDead) {
      this.ended = true;
      this.busy = true;
      this.clearAllTimers();
      this.hideAllOverlays();
      this.setTicker('⚠ 苏妙瑞气血耗尽，众男主急忙护你退回客栈休整……', 'warn');
      state.partyIds.forEach(id => {
        const st = getComputedStats(state, id);
        state.units[id].hp = Math.max(1, Math.round(st.maxHp * 0.55));
      });
      const finishCb = this.onFinish;
      this.onFinish = null;
      setTimeout(() => {
        if (finishCb) finishCb({ won: false });
      }, 1300);
      return true;
    }

    return false;
  }
}
