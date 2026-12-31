/**
 * 《红泪 · 朱砂渡（红颜侠女篇）》商业级主流程控制器
 * 新增：水墨转场幕布、标题 3D 视差、双层景深枫叶+流萤粒子、
 * 工笔全景大地图悬牌渲染、君子录多阶羁绊与解锁式秘闻、偏好设置面板
 */

import { CHARACTER_TEMPLATES, ELEMENTS, GALLERY_ITEMS, LOVE_INTEREST_IDS, SKILLS, TOWN_LOCATIONS, getBondRank } from './data/characters.js';
import { ITEMS, SHOP_STOCK } from './data/items.js';
import { CHAPTERS, QUESTS } from './data/quests.js';
import { STORY_SCENES } from './data/story.js';
import {
  createInitialState,
  getComputedStats,
  advanceTime,
  getTimeLabel,
  getReadyToLevelUpUnits,
  restAtInn,
  toggleUnitRow,
  addItem,
  equipItem,
  learnBook,
  giveGift,
  changeAffinity,
  recruitMember,
  getUnlockedGallery,
  saveGameToSlot,
  loadGameFromSlot,
  listSaveSlots,
  hasAnySave
} from './engine/state.js';
import { DialogueEngine } from './engine/dialogue.js';
import { BattleEngine } from './engine/battle.js';
import { audio } from './engine/audio.js';

const SETTINGS_KEY = 'honglei_otome_settings_v1';

class GameApp {
  constructor() {
    this.state = createInitialState();
    this.currentScreen = 'title';
    this.isTransitioning = false;
    this.settings = this.loadSettings();
    audio.setVolumes(this.settings.bgmVolume, this.settings.sfxVolume);

    this.screens = {
      title: document.getElementById('screen-title'),
      town: document.getElementById('screen-town'),
      dialogue: document.getElementById('screen-dialogue'),
      battle: document.getElementById('screen-battle')
    };

    this.curtain = document.getElementById('scene-curtain');
    this.modalOverlay = document.getElementById('modal-overlay');
    this.modalTitle = document.getElementById('modal-title');
    this.modalBody = document.getElementById('modal-body');
    this.toastContainer = document.getElementById('toast-container');

    this.dialogue = new DialogueEngine({
      getState: () => this.state,
      getSettings: () => this.settings,
      showToast: (msg, type) => this.showToast(msg, type),
      openLog: () => this.openDialogueLogModal(),
      openSave: () => this.openSaveLoadModal('save'),
      openSettings: () => this.openSettingsModal()
    });

    this.battle = new BattleEngine({
      getState: () => this.state,
      showToast: (msg, type) => this.showToast(msg, type)
    });

    this.bindGlobalEvents();
    this.initTitleParallax();
    this.initPetalsAndFireflies();
    this.refreshTitleButtons();
  }

  loadSettings() {
    const defaults = { textSpeed: 22, autoDelay: 1700, bgmVolume: 0.65, sfxVolume: 0.80 };
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return defaults;
      return { ...defaults, ...JSON.parse(raw) };
    } catch {
      return defaults;
    }
  }

  saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings));
    } catch { /* ignore */ }
  }

  bindGlobalEvents() {
    document.getElementById('btn-new-game').addEventListener('click', () => {
      audio.init();
      audio.playClick();
      this.startNewGame();
    });

    document.getElementById('btn-continue-game').addEventListener('click', () => {
      audio.init();
      audio.playClick();
      this.openSaveLoadModal('load');
    });

    document.getElementById('btn-open-gallery-title').addEventListener('click', () => {
      audio.init();
      audio.playClick();
      this.openGalleryModal();
    });

    document.getElementById('btn-open-settings-title').addEventListener('click', () => {
      audio.init();
      audio.playClick();
      this.openSettingsModal();
    });

    document.getElementById('btn-toggle-audio-town').addEventListener('click', () => {
      const on = audio.toggle();
      document.getElementById('btn-toggle-audio-town').textContent = on ? '♪' : '🔇';
    });

    document.getElementById('btn-open-party').addEventListener('click', () => { audio.playClick(); this.openPartyModal(); });
    document.getElementById('btn-open-bag').addEventListener('click', () => { audio.playClick(); this.openBagModal(); });
    document.getElementById('btn-open-affinity').addEventListener('click', () => { audio.playClick(); this.openAffinityModal(); });
    document.getElementById('btn-open-gallery').addEventListener('click', () => { audio.playClick(); this.openGalleryModal(); });
    document.getElementById('btn-open-save').addEventListener('click', () => { audio.playClick(); this.openSaveLoadModal('both'); });
    document.getElementById('btn-open-settings-town').addEventListener('click', () => { audio.playClick(); this.openSettingsModal(); });
    document.getElementById('hud-levelup-alert').addEventListener('click', () => { audio.playClick(); this.openInnModal(); });

    document.getElementById('modal-close').addEventListener('click', () => { audio.playClick(); this.closeModal(); });
    this.modalOverlay.addEventListener('click', (e) => {
      if (e.target === this.modalOverlay) this.closeModal();
    });
  }

  /** 标题页分层 3D 鼠标视差（桌面端背景与五层立绘形成真实空气透视） */
  initTitleParallax() {
    const titleBg = document.getElementById('title-bg');
    const sprites = document.querySelectorAll('#title-heroine-strip .strip-sprite');
    if (!titleBg) return;

    document.addEventListener('mousemove', (e) => {
      if (this.currentScreen !== 'title' || window.innerWidth <= 768) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;  // -1..1
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      titleBg.style.transform = `translate3d(${(-nx * 24).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px, 0) scale(1.06)`;
      sprites.forEach(sp => {
        const depth = parseFloat(sp.dataset.depth || '1');
        sp.style.transform = `translate3d(${(nx * 20 * depth).toFixed(1)}px, ${(ny * 6 * depth).toFixed(1)}px, 0)`;
      });
    });
  }

  refreshTitleButtons() {
    document.getElementById('btn-continue-game').disabled = !hasAnySave();
  }

  /** 带水墨黑幕柔和过渡的场景切换（含防连点锁、水平滚动归零与黑幕中点回调） */
  switchScreen(name, instant = false, onMidpoint = null) {
    if (this.isTransitioning && !instant) return false;

    const applySwitch = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollLeft = 0;
      document.body.scrollLeft = 0;
      this.currentScreen = name;
      document.body.dataset.screen = name;
      Object.entries(this.screens).forEach(([k, el]) => {
        el.classList.toggle('active', k === name);
      });
      if (name === 'battle') audio.startBgm('battle');
      else if (name === 'dialogue') audio.startBgm('romance');
      else if (name === 'town') audio.startBgm('town');
      if (onMidpoint) onMidpoint();
    };

    if (instant || !this.curtain || this.currentScreen === name) {
      applySwitch();
      return true;
    }

    this.isTransitioning = true;
    this.curtain.classList.add('show');
    setTimeout(() => {
      applySwitch();
      requestAnimationFrame(() => {
        this.curtain.classList.remove('show');
        setTimeout(() => {
          this.isTransitioning = false;
        }, 240);
      });
    }, 220);
    return true;
  }

  showToast(message, type = 'default') {
    // 最多保留 2 条提示，避免连续提示在手机小屏堆叠遮挡
    while (this.toastContainer.children.length >= 2) {
      this.toastContainer.firstElementChild.remove();
    }
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    this.toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.35s ease';
      setTimeout(() => el.remove(), 380);
    }, 2800);
  }

  openModal(title, htmlOrBuilder) {
    this.modalTitle.textContent = title;
    this.modalBody.innerHTML = '';
    if (typeof htmlOrBuilder === 'string') this.modalBody.innerHTML = htmlOrBuilder;
    else if (typeof htmlOrBuilder === 'function') htmlOrBuilder(this.modalBody);
    this.modalOverlay.classList.remove('hidden');
  }

  closeModal() {
    this.modalOverlay.classList.add('hidden');
  }

  startNewGame() {
    if (this.isTransitioning) return;
    this.state = createInitialState();
    this.switchScreen('dialogue', false, () => {
      this.dialogue.playScene(STORY_SCENES.prologue, () => {
        this.state.chapter = 1;
        this.enterTown();
        this.showToast('第一章开启！轻触 HD-2D 立体沙盘上的七处江湖地标即可寻访或接取委托。', 'gold');
      });
    });
  }

  enterTown() {
    this.switchScreen('town', false, () => {
      this.renderTownHUD();
      this.renderTownMap();
    });
  }

  renderTownHUD() {
    const ch = CHAPTERS[this.state.chapter] || CHAPTERS[1];
    document.getElementById('hud-chapter').textContent = ch.title;
    document.getElementById('hud-day').textContent = getTimeLabel(this.state);
    document.getElementById('hud-gold').textContent = this.state.gold;
    document.getElementById('hud-objective').textContent = ch.objective;

    const readyUnits = getReadyToLevelUpUnits(this.state);
    const alertBtn = document.getElementById('hud-levelup-alert');
    if (readyUnits.length > 0) {
      alertBtn.textContent = `★ ${readyUnits.length}人可回客栈升级`;
      alertBtn.classList.remove('hidden');
    } else {
      alertBtn.classList.add('hidden');
    }

    const strip = document.getElementById('town-party-strip');
    strip.innerHTML = '';
    this.state.partyIds.forEach(id => {
      const u = this.state.units[id];
      const tpl = CHARACTER_TEMPLATES[id];
      const st = getComputedStats(this.state, id);
      const pill = document.createElement('div');
      pill.className = `party-mini-pill ${u.expToNext <= 0 ? 'ready-lv' : ''}`;
      pill.innerHTML = `
        <img src="${tpl.sprite}" alt="${tpl.name}" />
        <div class="pill-meta">
          <span class="pill-name">${tpl.name} Lv.${u.level}</span>
          <span class="pill-sub">${u.expToNext <= 0 ? '★待投宿升级' : `血${u.hp}/${st.maxHp} · 升需${u.expToNext}`}</span>
        </div>
      `;
      strip.appendChild(pill);
    });
  }

  getLocationCharacters(locId) {
    const ch = this.state.chapter;
    switch (locId) {
      case 'escort':     return ['chiyang'];
      case 'winery':     return ['qingzhou'];
      case 'apothecary': return ['suheng'];
      case 'astrology':  return ch >= 1 ? ['xuanlan'] : [];
      case 'pier':       return ch >= 2 ? ['shuangren'] : [];
      default:           return [];
    }
  }

  /** 渲染工笔全景大地图上的 7 处朱砂悬牌锚点 */
  renderTownMap() {
    const layer = document.getElementById('town-nodes-layer');
    layer.innerHTML = '';
    const readyUnits = getReadyToLevelUpUnits(this.state);

    TOWN_LOCATIONS.forEach(loc => {
      const node = document.createElement('button');
      node.className = 'map-node';
      if (loc.y >= 72) node.classList.add('tooltip-top');
      if (loc.x <= 22) node.classList.add('tooltip-left');
      if (loc.x >= 78) node.classList.add('tooltip-right');
      node.style.left = `${loc.x}%`;
      node.style.top = `${loc.y}%`;

      const chars = this.getLocationCharacters(loc.id);
      let badgeHtml = '';
      if (loc.id === 'inn' && readyUnits.length > 0) {
        node.classList.add('has-event');
        badgeHtml = '<span class="node-badge gold">可升级</span>';
      } else if (loc.id === 'guild') {
        const avail = this.getAvailableQuests().length;
        if (avail > 0) {
          node.classList.add('has-event');
          badgeHtml = `<span class="node-badge">${avail} 项委托</span>`;
        }
      } else if (loc.id === 'pier' && this.state.chapter < 2) {
        badgeHtml = '<span class="node-badge gold">夜游</span>';
      } else if (chars.length > 0) {
        const hasUnseen = chars.some(cid => (this.state.visitCounts[cid] || 0) < 2);
        if (hasUnseen) {
          node.classList.add('has-event');
          badgeHtml = '<span class="node-badge">心事</span>';
        }
      }

      const pixelStandHtml = chars.length > 0
        ? `<div class="map-pixel-stand">${chars.map(cid => {
            const t = CHARACTER_TEMPLATES[cid];
            const el = ELEMENTS[t.element];
            return `
              <div class="map-pixel-actor" style="--el-color:${el.color}">
                <img class="map-pixel-sprite pixel-art" src="${t.pixelSprite || t.sprite}" alt="${t.name}" />
                <span class="map-pixel-shadow"></span>
              </div>
            `;
          }).join('')}</div>`
        : '';

      const avatarsHtml = chars.length > 0
        ? `<div class="map-node-avatars">${chars.map(cid => {
            const t = CHARACTER_TEMPLATES[cid];
            return `<span class="mini-avatar-chip"><img class="pixel-art" src="${t.sprite}" alt="${t.name}" />${t.name}</span>`;
          }).join('')}</div>`
        : '';

      let tooltipText = loc.sub;
      if (loc.id === 'pier' && this.state.chapter < 2) {
        tooltipText = '西南红灯木船码头 · 晚风习习，常闻神秘黑衣剑客出没踪迹（第二章起楚霜刃驻守）';
      }

      node.innerHTML = `
        ${pixelStandHtml}
        <div class="map-pin-plaque">
          <span class="pin-seal-dot"></span>
          <span class="map-node-name">${loc.name}</span>
          ${badgeHtml}
        </div>
        ${avatarsHtml}
        <div class="map-node-tooltip">${tooltipText}</div>
      `;

      node.addEventListener('click', () => {
        if (this.isTransitioning) return;
        audio.playClick();
        this.handleLocationClick(loc);
      });

      layer.appendChild(node);
    });
  }

  handleLocationClick(loc) {
    if (loc.id === 'inn') { this.openInnModal(); return; }
    if (loc.id === 'guild') { this.openGuildModal('quests'); return; }

    const chars = this.getLocationCharacters(loc.id);
    if (chars.length === 0) {
      if (loc.id === 'pier') {
        const pierScene = {
          loc: '青莲古渡口 · 暮色初探',
          bg: loc.bg,
          lines: [
            { speaker: 'narrator', sprites: ['jinli'], text: '青莲古渡红灯初上，湖面薄雾轻笼。渡口老船夫压低声音说，近来常有一位背负寒铁长剑的漠北孤客在此徘徊，神色恍惚似受秘术所困。' },
            { speaker: 'jinli', sprites: ['jinli'], text: '（轻按腰间赤泪古玉）漠北孤鸿剑客……待百晓万事坊那头城防安顿好，一定要查明他的来历，不能让玄煞族再害无辜之人！' }
          ]
        };
        this.switchScreen('dialogue', false, () => {
          this.dialogue.playScene(pierScene, () => this.enterTown());
        });
        return;
      }
      this.showToast(`${loc.name}此刻静悄悄的，不妨晚些再来。`);
      return;
    }

    if (chars.length === 1) {
      this.visitCharacter(chars[0], loc);
      return;
    }

    this.openModal(`${loc.name} · 寻访佳偶`, (body) => {
      const tip = document.createElement('p');
      tip.className = 'card-desc';
      tip.style.marginBottom = '14px';
      tip.textContent = '选择一位想要攀谈相伴的男子（多加拜访可触发专属心动剧情并提升好感）：';
      body.appendChild(tip);

      const grid = document.createElement('div');
      grid.className = 'card-grid';
      chars.forEach(cid => {
        const tpl = CHARACTER_TEMPLATES[cid];
        const aff = this.state.affinity[cid] || 0;
        const card = document.createElement('div');
        card.className = 'heroine-card';
        card.innerHTML = `
          <img src="${tpl.sprite}" alt="${tpl.name}" />
          <div>
            <div class="card-title-row">
              <span class="card-title">${tpl.name}</span>
              <span class="age-tag">${tpl.age}</span>
            </div>
            <p class="card-desc" style="margin:6px 0">${tpl.title}</p>
            <p class="card-meta" style="margin-bottom:10px">当前好感：${aff} / 100</p>
            <button class="action-btn">上前搭话</button>
          </div>
        `;
        card.querySelector('button').addEventListener('click', () => {
          audio.playClick();
          this.closeModal();
          this.visitCharacter(cid, loc);
        });
        grid.appendChild(card);
      });
      body.appendChild(grid);
    });
  }

  visitCharacter(targetId, loc) {
    if (this.isTransitioning) return;
    const count = this.state.visitCounts[targetId] || 0;
    const tpl = CHARACTER_TEMPLATES[targetId];
    this.state.visitCounts[targetId] = count + 1;
    advanceTime(this.state);

    const sceneKey = count === 0 ? `visit_${targetId}_1` : count === 1 ? `visit_${targetId}_2` : null;
    if (sceneKey && STORY_SCENES[sceneKey]) {
      this.switchScreen('dialogue', false, () => {
        this.dialogue.playScene(STORY_SCENES[sceneKey], () => this.enterTown());
      });
      return;
    }

    const casualLines = {
      chiyang: [
        '哼，怎么又跑来镇远镖局找我啦？……好吧，刚押完镖手头宽裕，走，请你吃糖炒栗子去！',
        '苏妙瑞，下次打架别老冲在最前面，让我这镇远少主挡在你前头听见没有！'
      ],
      qingzhou: [
        '小丫头怎么总爱往醉月酒坊钻？来，坐到顾叔身边来，给你温了一壶甜润桂花酿。',
        '外头江湖风波再大，进了醉月坊这道门你只管歇着，天塌下来有我替你撑着。'
      ],
      suheng: [
        '妙瑞来了？门外闲杂人等我刚用苦药汤打发走了，快进来喝我专为你留的冰糖雪梨茶吧。',
        '只要妙瑞肯常来济世药庐坐坐，我便觉得这满院草药都生了甜香。'
      ],
      xuanlan: [
        '……又踩乱我的星尘线。算了，看在你特地跑一趟的份上，桌上那碟温好的桂花糕全赏你吃吧。',
        '少问我今天卦象如何——只要你平安站在占星阁里，对我而言便是上上签。'
      ],
      shuangren: [
        '苏姑娘步履愈发轻盈！若不嫌弃，霜刃愿以木剑陪姑娘拆招十合。',
        '在下嘴笨，不会说江南公子那些花言巧语……但只要姑娘回头，我定在身后一步之内。'
      ]
    };

    const pool = casualLines[targetId] || ['今日江南风和日丽，与你相伴甚是舒心。'];
    const line = pool[count % pool.length];

    const dynamicScene = {
      loc: `${loc.name} · 闲叙`,
      bg: loc.bg,
      lines: [
        { speaker: targetId, sprites: ['jinli', targetId], fx: 'blush', text: line },
        { speaker: 'narrator', sprites: ['jinli', targetId], text: `你与${tpl.name}度过了一段轻松融洽的时光，彼此情意更深了一分。` }
      ]
    };

    this.switchScreen('dialogue', false, () => {
      this.dialogue.playScene(dynamicScene, () => {
        changeAffinity(this.state, targetId, 4);
        audio.playLove();
        this.showToast(`${tpl.name} 好感度 +4 ♥`, 'love');
        this.enterTown();
      });
    });
  }

  openInnModal() {
    const readyIds = getReadyToLevelUpUnits(this.state);
    this.openModal('归云客栈 · 投宿休整与升级', (body) => {
      body.innerHTML = `
        <div class="panel-card ${readyIds.length > 0 ? 'highlight' : ''}" style="margin-bottom:14px">
          <div class="card-title-row">
            <span class="card-title">老板娘 · 娇葵迎客</span>
            <span class="card-meta">投宿费用：30 两 / 晚</span>
          </div>
          <p class="card-desc">
            “苏女侠来啦！按咱朱砂渡的规矩，打完架经验倒计归零后，必须回客栈舒舒服服睡上一觉，筋骨舒展了才会正式【升级】哦！顺带全员气血真气回满！”
          </p>
          <p class="card-meta">
            ${readyIds.length > 0
              ? `★ 当前可升级同伴：${readyIds.map(id => CHARACTER_TEMPLATES[id].name).join('、')}`
              : '当前暂无经验归零的同伴，但仍可投宿恢复全员气血与真气。'}
          </p>
          <div style="margin-top:6px;display:flex;gap:10px;flex-wrap:wrap">
            <button id="btn-inn-rest" class="action-btn">投宿歇息一夜（30 两）</button>
            <button id="btn-inn-free-rest" class="action-btn secondary">厢房微憩（免费回满状态，不耗银）</button>
          </div>
        </div>
        <h3 style="font-family:var(--font-serif);font-size:15px;color:var(--gold-bright);margin-bottom:10px">全员经验倒计一览</h3>
        <div class="card-grid" id="inn-party-grid"></div>
      `;

      const grid = body.querySelector('#inn-party-grid');
      this.state.partyIds.forEach(id => {
        const u = this.state.units[id];
        const tpl = CHARACTER_TEMPLATES[id];
        const st = getComputedStats(this.state, id);
        const div = document.createElement('div');
        div.className = `panel-card ${u.expToNext <= 0 ? 'highlight' : ''}`;
        div.innerHTML = `
          <div class="card-title-row">
            <span class="card-title">${tpl.name} (Lv.${u.level})</span>
            <span class="el-tag ${ELEMENTS[tpl.element].css}">${ELEMENTS[tpl.element].name}</span>
          </div>
          <div class="card-desc">气血 ${u.hp}/${st.maxHp} · 真气 ${u.mp}/${st.maxMp}</div>
          <div class="card-meta">${u.expToNext <= 0 ? '★ 经验已满！投宿即可升级' : `距离升级还需经验：${u.expToNext}`}</div>
        `;
        grid.appendChild(div);
      });

      const doRest = (cost) => {
        if (cost > 0 && this.state.gold < cost) {
          this.showToast('银两不足 30 两，可选择免费微憩！');
          return;
        }
        this.state.gold -= cost;
        const leveled = restAtInn(this.state);
        audio.playLevelUp();
        this.closeModal();
        this.renderTownHUD();
        this.renderTownMap();
        if (leveled.length > 0) {
          this.showToast(`🌙 一夜好眠！${leveled.map(x => `${x.name}升至 Lv.${x.newLevel}`).join('，')}！全员状态回满！`, 'gold');
        } else {
          this.showToast('🌙 在归云客栈安稳歇息了一夜，全员气血与真气已完全恢复！');
        }
      };

      body.querySelector('#btn-inn-rest').addEventListener('click', () => doRest(30));
      body.querySelector('#btn-inn-free-rest').addEventListener('click', () => doRest(0));
    });
  }

  getAvailableQuests() {
    return QUESTS.filter(q => {
      if (q.repeatable) {
        return this.state.chapter >= q.chapter && (!q.maxChapter || this.state.chapter <= q.maxChapter);
      }
      return q.chapter === this.state.chapter && !this.state.completedQuests.includes(q.id);
    });
  }

  openGuildModal(activeTab = 'quests') {
    this.openModal('百晓万事坊 · 委托榜与商行', (body) => {
      const tabBar = document.createElement('div');
      tabBar.className = 'tab-bar';
      tabBar.innerHTML = `
        <button class="tab-btn ${activeTab === 'quests' ? 'active' : ''}" data-tab="quests">悬赏委托榜</button>
        <button class="tab-btn ${activeTab === 'shop' ? 'active' : ''}" data-tab="shop">万事商行（银两：${this.state.gold} 两）</button>
      `;
      body.appendChild(tabBar);

      tabBar.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          audio.playClick();
          this.openGuildModal(btn.dataset.tab);
        });
      });

      if (activeTab === 'quests') {
        const list = this.getAvailableQuests();
        const grid = document.createElement('div');
        grid.className = 'card-grid two-col';
        list.forEach(q => {
          const card = document.createElement('div');
          card.className = `panel-card ${q.isChapterEnd ? 'highlight' : ''}`;
          card.innerHTML = `
            <div class="card-title-row">
              <span class="card-title">${q.title}</span>
              ${q.isChapterEnd ? '<span class="node-badge">推进章节</span>' : q.repeatable ? '<span class="node-badge gold">可重复</span>' : ''}
            </div>
            <div class="card-desc">雇主：${q.client}</div>
            <div class="card-desc">${q.desc}</div>
            <div class="card-meta">基础报酬：${q.rewardGold} 两${q.bonusGold ? `（完美达成额外 +${q.bonusGold} 两！）` : ''}</div>
            <button class="action-btn">承接此委托</button>
          `;
          card.querySelector('button').addEventListener('click', () => {
            audio.playClick();
            this.closeModal();
            this.runQuest(q);
          });
          grid.appendChild(card);
        });
        body.appendChild(grid);
      } else {
        const tip = document.createElement('p');
        tip.className = 'card-desc';
        tip.style.marginBottom = '12px';
        tip.textContent = '提示：购买【秘籍】后可在行囊中让同伴永久学习法术（微降最大真气）；【符箓】为一次性法术，不损真气上限；【赠礼】可在【君子录】中赠予心仪男主！';
        body.appendChild(tip);

        const grid = document.createElement('div');
        grid.className = 'card-grid';
        SHOP_STOCK.forEach(itemId => {
          const item = ITEMS[itemId];
          const owned = this.state.inventory[itemId] || 0;
          const catLabel = {
            weapon: '兵器', armor: '护具', consumable: '丹药',
            talisman: '符箓', book: '法术秘籍', gift: '心仪赠礼'
          }[item.category];

          const card = document.createElement('div');
          card.className = 'panel-card';
          card.innerHTML = `
            <div class="card-title-row">
              <span class="card-title">${item.name}</span>
              <span class="node-badge gold">${catLabel}</span>
            </div>
            <div class="card-desc">${item.desc}</div>
            <div class="card-meta">售价：${item.price} 两 · 持有：${owned}</div>
            <button class="action-btn" ${this.state.gold < item.price ? 'disabled' : ''}>购买</button>
          `;
          card.querySelector('button').addEventListener('click', () => {
            if (this.state.gold < item.price) return;
            this.state.gold -= item.price;
            addItem(this.state, itemId, 1);
            audio.playClick();
            this.showToast(`购得【${item.name}】！`, 'gold');
            this.renderTownHUD();
            this.openGuildModal('shop');
          });
          grid.appendChild(card);
        });
        body.appendChild(grid);
      }
    });
  }

  runQuest(quest) {
    if (this.isTransitioning) return;
    const startFight = () => {
      this.switchScreen('battle', false, () => {
        this.battle.startBattle(quest, (res) => {
          if (!res.won) {
            this.showToast('此战暂且受挫，众人已退回客栈休整，强化后再战！');
            this.enterTown();
            return;
          }

          const finalizeQuest = () => {
            if (!quest.repeatable && !this.state.completedQuests.includes(quest.id)) {
              this.state.completedQuests.push(quest.id);
            }

            let totalReward = quest.rewardGold || 0;
            const perfectFlag = `${quest.id}_perfect`;
            const gotBonus = quest.bonusGold && this.state.flags[perfectFlag];
            if (gotBonus) totalReward += quest.bonusGold;

            if (totalReward > 0) {
              this.state.gold += totalReward;
              this.showToast(
                gotBonus
                  ? `🎉 完美达成委托！获基础报酬与额外赏金共 ${totalReward} 两！`
                  : `委托完成！获得报酬 ${totalReward} 两。`,
                'gold'
              );
            }

            advanceTime(this.state);

            if (quest.id === 'q_ch1_end') {
              recruitMember(this.state, 'shuangren');
              this.state.chapter = 2;
              this.showToast('★ 冷面剑客【楚霜刃】正式加入队伍！', 'gold');
            } else if (quest.id === 'q_ch2_end') {
              recruitMember(this.state, 'xuanlan');
              this.state.chapter = 3;
              this.showToast('★ 清冷天才【谢玄澜】正式加入队伍！完整五连击解锁！', 'gold');
            }

            if (quest.postScene === 'ending_dispatcher') {
              this.playFinalEnding();
              return;
            }

            this.enterTown();
          };

          if (quest.postScene && quest.postScene !== 'ending_dispatcher' && STORY_SCENES[quest.postScene]) {
            this.switchScreen('dialogue', false, () => {
              this.dialogue.playScene(STORY_SCENES[quest.postScene], finalizeQuest);
            });
          } else {
            finalizeQuest();
          }
        });
      });
    };

    if (quest.preScene && STORY_SCENES[quest.preScene]) {
      this.switchScreen('dialogue', false, () => {
        this.dialogue.playScene(STORY_SCENES[quest.preScene], startFight);
      });
    } else {
      startFight();
    }
  }

  playFinalEnding() {
    const chosen = LOVE_INTEREST_IDS.find(h => this.state.flags[`eve_target_${h}`]);
    let sceneKey = 'ending_solo';

    if (chosen && (this.state.affinity[chosen] || 0) >= 30) {
      sceneKey = `ending_${chosen}`;
    }

    this.switchScreen('dialogue', false, () => {
      this.dialogue.playScene(STORY_SCENES[sceneKey], () => {
        this.refreshTitleButtons();
        this.switchScreen('title');
        this.showToast('恭喜通关《红泪 · 朱砂渡（红颜侠女篇）》！已解锁专属绘卷，欢迎在画廊鉴赏！', 'love');
      });
    });
  }

  openPartyModal() {
    this.openModal('队伍与前后排阵型', (body) => {
      const tip = document.createElement('p');
      tip.className = 'card-desc';
      tip.style.marginBottom = '14px';
      tip.textContent = '前排（最多3人）施展武技物理攻击，后排（最多3人）施展道法奇术与治疗。建议顾青舟配【翠竹灵玉扇】站后排，苏妙瑞、霍赤阳、楚霜刃守前排！';
      body.appendChild(tip);

      const grid = document.createElement('div');
      grid.className = 'card-grid';

      this.state.partyIds.forEach(id => {
        const u = this.state.units[id];
        const tpl = CHARACTER_TEMPLATES[id];
        const st = getComputedStats(this.state, id);
        const el = ELEMENTS[tpl.element];
        const wName = u.weapon ? ITEMS[u.weapon].name : '未佩兵器';
        const aName = u.armor ? ITEMS[u.armor].name : '布衣';
        const skillNames = u.skills.map(sid => SKILLS[sid]?.name).filter(Boolean).join('、');

        const card = document.createElement('div');
        card.className = `panel-card ${u.expToNext <= 0 ? 'highlight' : ''}`;
        card.innerHTML = `
          <div class="card-title-row">
            <span class="card-title">${tpl.name} Lv.${u.level}</span>
            <span>
              <span class="el-tag ${el.css}">${el.name}</span>
              <span class="node-badge ${u.row === 'front' ? '' : 'gold'}">${u.row === 'front' ? '前排·武技' : '后排·道法'}</span>
            </span>
          </div>
          <div class="card-desc">
            气血 ${u.hp}/${st.maxHp} · 真气 ${u.mp}/${st.maxMp}${u.mpPenaltyTotal ? ` (秘籍耗-${u.mpPenaltyTotal})` : ''}<br/>
            物攻 ${st.atk} · 法攻 ${st.mag} · 防御 ${st.def} · 身法 ${st.spd}<br/>
            兵器：${wName} ｜ 护具：${aName}<br/>
            已习招式：${skillNames || '无'}
          </div>
          <div class="card-meta">${u.expToNext <= 0 ? '★ 经验已满，请往归云客栈投宿升级' : `升级倒计经验：${u.expToNext}`}</div>
          <button class="action-btn secondary">调换至${u.row === 'front' ? '后排（道法）' : '前排（武技）'}</button>
        `;
        card.querySelector('button').addEventListener('click', () => {
          const r = toggleUnitRow(this.state, id);
          audio.playClick();
          if (!r.ok) this.showToast(r.msg);
          else {
            this.showToast(`${tpl.name} 已调整至${r.row === 'front' ? '前排' : '后排'}！`);
            this.openPartyModal();
          }
        });
        grid.appendChild(card);
      });

      body.appendChild(grid);
    });
  }

  openBagModal() {
    this.openModal('行囊 · 装备与秘籍研习', (body) => {
      const entries = Object.entries(this.state.inventory).filter(([, c]) => c > 0);
      if (entries.length === 0) {
        body.innerHTML = '<p class="card-desc">行囊空空如也，去【百晓万事坊】商行置办些兵器、符箓与心仪赠礼吧。</p>';
        return;
      }

      const grid = document.createElement('div');
      grid.className = 'card-grid';

      entries.forEach(([itemId, cnt]) => {
        const item = ITEMS[itemId];
        if (!item) return;
        const card = document.createElement('div');
        card.className = 'panel-card';

        let actionHtml = '';
        if (item.category === 'weapon' || item.category === 'armor' || item.category === 'book') {
          const options = this.state.partyIds
            .map(uid => `<option value="${uid}">${CHARACTER_TEMPLATES[uid].name}</option>`)
            .join('');
          const btnLabel = item.category === 'book' ? '研习秘籍' : '穿戴装备';
          actionHtml = `
            <div style="display:flex;gap:8px;margin-top:4px">
              <select class="hud-btn" style="flex:1">${options}</select>
              <button class="action-btn">${btnLabel}</button>
            </div>
          `;
        } else if (item.category === 'gift') {
          actionHtml = '<div class="card-meta">请前往【君子录】赠予心仪之人。</div>';
        } else {
          actionHtml = '<div class="card-meta">可在战斗中的【丹药符箓】指令里使用。</div>';
        }

        card.innerHTML = `
          <div class="card-title-row">
            <span class="card-title">${item.name} ×${cnt}</span>
          </div>
          <div class="card-desc">${item.desc}</div>
          ${actionHtml}
        `;

        const btn = card.querySelector('button');
        if (btn) {
          btn.addEventListener('click', () => {
            const uid = card.querySelector('select').value;
            audio.playClick();
            if (item.category === 'book') {
              const res = learnBook(this.state, uid, itemId);
              this.showToast(res.msg, res.ok ? 'gold' : 'default');
            } else {
              equipItem(this.state, uid, itemId);
              this.showToast(`${CHARACTER_TEMPLATES[uid].name} 已装备【${item.name}】！`, 'gold');
            }
            this.renderTownHUD();
            this.openBagModal();
          });
        }
        grid.appendChild(card);
      });

      body.appendChild(grid);
    });
  }

  /** 君子录：含羁绊等阶、赠礼与解锁式个人秘闻 */
  openAffinityModal() {
    this.openModal('君子录 · 羁绊传闻与赠礼', (body) => {
      const gifts = Object.entries(this.state.inventory)
        .filter(([id, c]) => c > 0 && ITEMS[id]?.category === 'gift');

      const tip = document.createElement('p');
      tip.className = 'card-desc';
      tip.style.marginBottom = '14px';
      tip.textContent = '提升好感度可逐条解锁每位男主不为人知的【个人秘闻】；决战前夜选择心仪之人且好感达到 30 以上，即可携手步入专属恋爱结局！';
      body.appendChild(tip);

      const grid = document.createElement('div');
      grid.className = 'card-grid two-col';

      LOVE_INTEREST_IDS.forEach(tid => {
        const tpl = CHARACTER_TEMPLATES[tid];
        const aff = this.state.affinity[tid] || 0;
        const bond = getBondRank(aff);
        const heartsCount = bond.hearts;
        const hearts = '♥'.repeat(heartsCount) + '♡'.repeat(5 - heartsCount);
        const joined = this.state.partyIds.includes(tid);

        const secretsHtml = (tpl.secrets || []).map(sec => {
          const unlocked = aff >= sec.req;
          return `<div class="secret-line ${unlocked ? '' : 'locked'}">${unlocked ? sec.text : `🔒 好感达到 ${sec.req} 解锁个人秘闻`}</div>`;
        }).join('');

        const giftCtrl = gifts.length > 0
          ? `<div style="display:flex;gap:6px;margin-top:8px">
               <select class="hud-btn" style="flex:1;font-size:12px">
                 ${gifts.map(([gid, c]) => `<option value="${gid}">${ITEMS[gid].name}(${c})</option>`).join('')}
               </select>
               <button class="action-btn">赠礼</button>
             </div>`
          : '<div class="card-meta" style="margin-top:6px">暂无赠礼（可在百晓万事坊商行购得）</div>';

        const card = document.createElement('div');
        card.className = 'heroine-card';
        card.innerHTML = `
          <div class="heroine-card-top">
            <img src="${tpl.sprite}" alt="${tpl.name}" />
            <div class="heroine-card-head">
              <div class="card-title-row">
                <span class="card-title">${tpl.name}</span>
                <span>
                  <span class="age-tag">${tpl.age}</span>
                  <span class="el-tag ${ELEMENTS[tpl.element].css}">${ELEMENTS[tpl.element].name}</span>
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;margin-top:4px;flex-wrap:wrap">
                <span class="bond-rank-pill">${bond.label}</span>
                <span class="hearts-bar" title="好感度 ${aff}/100">${hearts} <span style="font-size:12px;color:var(--gold-bright)">${aff}</span></span>
              </div>
              <p class="card-desc" style="margin-top:6px">${tpl.bio}</p>
            </div>
          </div>
          <div class="heroine-card-bottom">
            <div class="secrets-box">${secretsHtml}</div>
            <div class="heroine-card-foot">
              <span class="card-meta">${joined ? '● 已同行入队' : '○ 尚未入队'}</span>
            </div>
            ${giftCtrl}
          </div>
        `;

        const btn = card.querySelector('button');
        if (btn) {
          btn.addEventListener('click', () => {
            const gid = card.querySelector('select').value;
            const res = giveGift(this.state, tid, gid);
            if (res.ok) {
              audio.playLove();
              this.showToast(res.msg, 'love');
              this.openAffinityModal();
            }
          });
        }

        grid.appendChild(card);
      });

      body.appendChild(grid);
    });
  }

  /** 专业偏好设置弹窗（文字速度、自动播放停顿、BGM 与音效独立音量） */
  openSettingsModal() {
    this.openModal('偏好设置 · 丝竹雅乐与阅读节奏', (body) => {
      body.innerHTML = `
        <div class="setting-row">
          <div>
            <div class="setting-label">背景丝竹音量</div>
            <div class="card-desc">控制古筝、箫韵与战斗堂鼓的背景配乐音量</div>
          </div>
          <div class="setting-ctrl">
            <input id="set-bgm" type="range" min="0" max="100" value="${Math.round(this.settings.bgmVolume * 100)}" />
            <span id="val-bgm" class="card-meta" style="min-width:38px">${Math.round(this.settings.bgmVolume * 100)}%</span>
          </div>
        </div>
        <div class="setting-row">
          <div>
            <div class="setting-label">交互与战斗音效</div>
            <div class="card-desc">控制点击、心动好感、招式命中与连击和弦音量</div>
          </div>
          <div class="setting-ctrl">
            <input id="set-sfx" type="range" min="0" max="100" value="${Math.round(this.settings.sfxVolume * 100)}" />
            <span id="val-sfx" class="card-meta" style="min-width:38px">${Math.round(this.settings.sfxVolume * 100)}%</span>
          </div>
        </div>
        <div class="setting-row">
          <div>
            <div class="setting-label">文字浮现速度</div>
            <div class="card-desc">调至最右可瞬间显示整句台词</div>
          </div>
          <div class="setting-ctrl">
            <select id="set-speed" class="hud-btn">
              <option value="36" ${this.settings.textSpeed === 36 ? 'selected' : ''}>舒缓品读</option>
              <option value="22" ${this.settings.textSpeed === 22 ? 'selected' : ''}>标准节奏（推荐）</option>
              <option value="10" ${this.settings.textSpeed === 10 ? 'selected' : ''}>明快疾行</option>
              <option value="0" ${this.settings.textSpeed === 0 ? 'selected' : ''}>瞬间显示</option>
            </select>
          </div>
        </div>
        <div class="setting-row" style="border-bottom:none">
          <div>
            <div class="setting-label">自动播放停顿</div>
            <div class="card-desc">开启对话【自动】模式时每句停留时长</div>
          </div>
          <div class="setting-ctrl">
            <select id="set-auto" class="hud-btn">
              <option value="1200" ${this.settings.autoDelay === 1200 ? 'selected' : ''}>较快 (1.2 秒)</option>
              <option value="1700" ${this.settings.autoDelay === 1700 ? 'selected' : ''}>适中 (1.7 秒)</option>
              <option value="2500" ${this.settings.autoDelay === 2500 ? 'selected' : ''}>从容 (2.5 秒)</option>
            </select>
          </div>
        </div>
      `;

      const bgmSlider = body.querySelector('#set-bgm');
      const sfxSlider = body.querySelector('#set-sfx');
      bgmSlider.addEventListener('input', () => {
        this.settings.bgmVolume = Number(bgmSlider.value) / 100;
        body.querySelector('#val-bgm').textContent = `${bgmSlider.value}%`;
        audio.setVolumes(this.settings.bgmVolume, this.settings.sfxVolume);
        this.saveSettings();
      });
      sfxSlider.addEventListener('input', () => {
        this.settings.sfxVolume = Number(sfxSlider.value) / 100;
        body.querySelector('#val-sfx').textContent = `${sfxSlider.value}%`;
        audio.setVolumes(this.settings.bgmVolume, this.settings.sfxVolume);
        this.saveSettings();
      });
      sfxSlider.addEventListener('change', () => audio.playClick());

      body.querySelector('#set-speed').addEventListener('change', (e) => {
        this.settings.textSpeed = Number(e.target.value);
        this.saveSettings();
        audio.playClick();
      });
      body.querySelector('#set-auto').addEventListener('change', (e) => {
        this.settings.autoDelay = Number(e.target.value);
        this.saveSettings();
        audio.playClick();
      });
    });
  }

  openGalleryModal() {
    const unlocked = new Set(getUnlockedGallery());
    this.openModal(`丹青绘卷 · 已收录 ${unlocked.size} / ${GALLERY_ITEMS.length}`, (body) => {
      const grid = document.createElement('div');
      grid.className = 'gallery-grid';

      GALLERY_ITEMS.forEach(item => {
        const isOpen = unlocked.has(item.id);
        const div = document.createElement('div');
        div.className = `gallery-item ${isOpen ? '' : 'locked'}`;
        if (isOpen) {
          div.innerHTML = `
            <img src="${item.img}" alt="${item.title}" style="${item.isPortrait ? 'object-fit:contain;background:#201815' : ''}" />
            <div class="gallery-caption"><strong>${item.title}</strong><br/><span style="color:var(--paper-muted);font-size:11px">${item.desc}</span></div>
          `;
          div.addEventListener('click', () => {
            audio.playClick();
            this.openModal(item.title, `
              <img src="${item.img}" alt="${item.title}" style="width:100%;max-height:66vh;object-fit:contain;border-radius:6px;background:#110e0d" />
              <p class="card-desc" style="margin-top:10px;text-align:center">${item.desc}</p>
            `);
          });
        } else {
          div.innerHTML = `
            <div class="gallery-lock-box">未解锁绘卷</div>
            <div class="gallery-caption">${item.title}</div>
          `;
        }
        grid.appendChild(div);
      });

      body.appendChild(grid);
    });
  }

  openSaveLoadModal(mode = 'both') {
    const slots = listSaveSlots();
    const title = mode === 'load' ? '再续前缘 · 读取存档' : mode === 'save' ? '保存当前进度' : '卷宗存档与读取';

    this.openModal(title, (body) => {
      const tip = document.createElement('p');
      tip.className = 'card-desc';
      tip.style.marginBottom = '12px';
      tip.textContent = '建议在【决战前夜】或重大委托前留一份存档，以便随时读档体验五位性格迥异男主的不同结局！';
      body.appendChild(tip);

      const grid = document.createElement('div');
      grid.className = 'card-grid';

      slots.forEach(({ slot, meta }) => {
        const card = document.createElement('div');
        card.className = 'panel-card';
        const chName = meta ? (CHAPTERS[meta.chapter]?.title || `第${meta.chapter}章`) : '空卷宗';

        card.innerHTML = `
          <div class="card-title-row">
            <span class="card-title">卷宗 ${slot}</span>
            <span class="card-meta">${meta ? meta.savedAt : '未记录'}</span>
          </div>
          <div class="card-desc">
            ${meta
              ? `${chName} · 第 ${meta.day} 日<br/>银两：${meta.gold} 两 ｜ 倾心：${meta.topTarget}`
              : '尚无存档记录'}
          </div>
          <div style="display:flex;gap:8px;margin-top:4px">
            ${mode !== 'load' ? '<button class="action-btn btn-save">存入此卷</button>' : ''}
            ${mode !== 'save' ? `<button class="action-btn secondary btn-load" ${!meta ? 'disabled' : ''}>读取重游</button>` : ''}
          </div>
        `;

        const btnSave = card.querySelector('.btn-save');
        if (btnSave) {
          btnSave.addEventListener('click', () => {
            saveGameToSlot(this.state, slot);
            audio.playClick();
            this.refreshTitleButtons();
            this.showToast(`进度已保存至卷宗 ${slot}！`, 'gold');
            this.openSaveLoadModal(mode);
          });
        }

        const btnLoad = card.querySelector('.btn-load');
        if (btnLoad) {
          btnLoad.addEventListener('click', () => {
            const loaded = loadGameFromSlot(slot);
            if (!loaded?.state) return;
            this.state = loaded.state;
            audio.playClick();
            this.closeModal();
            this.enterTown();
            this.showToast(`已读取卷宗 ${slot}，重返朱砂渡！`, 'gold');
          });
        }

        grid.appendChild(card);
      });

      body.appendChild(grid);
    });
  }

  openDialogueLogModal() {
    this.openModal('前文对话回看', (body) => {
      if (this.state.dialogueLog.length === 0) {
        body.innerHTML = '<p class="card-desc">暂无对话记录。</p>';
        return;
      }
      this.state.dialogueLog.slice().reverse().forEach(entry => {
        const div = document.createElement('div');
        div.style.cssText = 'padding:8px 0;border-bottom:1px solid rgba(214,172,92,0.2);font-family:var(--font-serif);';
        div.innerHTML = `<strong style="color:var(--gold-bright)">【${entry.speaker}】</strong> <span style="color:var(--paper-warm)">${entry.text}</span>`;
        body.appendChild(div);
      });
    });
  }

  /** HD-2D 像素红枫 + Bloom 发光像素流萤 & 战意微尘粒子层 */
  initPetalsAndFireflies() {
    const canvas = document.getElementById('petal-canvas');
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.imageSmoothingEnabled = false;
    };
    resize();
    window.addEventListener('resize', resize);

    const petals = Array.from({ length: 20 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() < 0.5 ? 4 : 6,
      vx: -0.32 - Math.random() * 0.58,
      vy: 0.36 + Math.random() * 0.62,
      sway: Math.random() * Math.PI * 2,
      alpha: 0.30 + Math.random() * 0.42
    }));

    const fireflies = Array.from({ length: 24 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() < 0.45 ? 4 : 2,
      phase: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -0.18 - Math.random() * 0.34
    }));

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const scr = this.currentScreen;

      if (scr === 'title' || scr === 'town' || scr === 'dialogue') {
        petals.forEach(p => {
          p.sway += 0.03;
          p.x += p.vx + Math.sin(p.sway) * 0.25;
          p.y += p.vy;
          if (p.y > canvas.height + 20) { p.y = -15; p.x = Math.random() * canvas.width * 1.15; }
          if (p.x < -20) p.x = canvas.width + 15;

          const sx = Math.round(p.x / 2) * 2;
          const sy = Math.round(p.y / 2) * 2;
          const s = p.size;
          const fade = scr === 'dialogue' ? 0.55 : 1;
          ctx.save();
          ctx.globalAlpha = p.alpha * fade;
          ctx.fillStyle = '#e04f3d';
          ctx.fillRect(sx, sy, s, s);
          ctx.fillStyle = '#ff9866';
          ctx.fillRect(sx + s * 0.5, sy - s * 0.5, s * 0.5, s * 0.5);
          ctx.restore();
        });
      }

      if (scr === 'title' || scr === 'town' || scr === 'dialogue' || scr === 'battle') {
        const isBattle = scr === 'battle';
        fireflies.forEach(f => {
          f.phase += isBattle ? 0.052 : 0.032;
          f.x += f.vx + Math.sin(f.phase * 0.7) * 0.24;
          f.y += isBattle ? f.vy * 1.65 : f.vy;
          if (f.y < -12) { f.y = canvas.height + 12; f.x = Math.random() * canvas.width; }
          if (f.x < -12) f.x = canvas.width + 12;
          if (f.x > canvas.width + 12) f.x = -12;

          const glow = 0.22 + (Math.sin(f.phase) * 0.5 + 0.5) * 0.68;
          const sx = Math.round(f.x / 2) * 2;
          const sy = Math.round(f.y / 2) * 2;
          ctx.save();
          ctx.globalAlpha = scr === 'dialogue' ? glow * 0.65 : glow;
          ctx.fillStyle = isBattle ? '#ffbe66' : '#ffe49e';
          ctx.shadowColor = isBattle ? '#ff6a33' : '#f5c76b';
          ctx.shadowBlur = isBattle ? 10 : 12;
          ctx.fillRect(sx, sy, f.size, f.size);
          ctx.restore();
        });
      }

      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

function bootGame() {
  if (window.__hongleiOtomeApp) return;
  document.body.dataset.screen = 'title';
  window.__hongleiOtomeApp = new GameApp();
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootGame, { once: true });
} else {
  bootGame();
}
