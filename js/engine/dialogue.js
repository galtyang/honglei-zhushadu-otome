/**
 * 商业级 AVG 视觉小说对话引擎
 * 支持：呼吸立绘、副头像八角玉框、镜头震动/心动柔光/红玉闪光/轻跳/特写推进、纯享隐藏UI与可调字速
 */

import { CHARACTER_TEMPLATES, ELEMENTS } from '../data/characters.js';
import { changeAffinity, unlockGalleryItem } from './state.js';
import { audio } from './audio.js';

export class DialogueEngine {
  constructor(callbacks) {
    this.cb = callbacks; // { getState, getSettings, showToast, openLog, openSave, openSettings }
    this.queue = [];
    this.onComplete = null;
    this.typingTimer = null;
    this.autoTimer = null;
    this.isTyping = false;
    this.fullText = '';
    this.autoMode = false;
    this.waitingChoice = false;
    this.uiHidden = false;

    this.els = {
      screen: document.getElementById('screen-dialogue'),
      bg: document.getElementById('dialogue-bg'),
      moodFx: document.getElementById('dialogue-mood-fx'),
      cgLayer: document.getElementById('dialogue-cg-layer'),
      cgImg: document.getElementById('dialogue-cg-img'),
      sprites: document.getElementById('dialogue-sprites'),
      topbar: document.getElementById('dialogue-topbar'),
      locTag: document.getElementById('dialogue-location-tag'),
      choices: document.getElementById('dialogue-choices'),
      box: document.getElementById('dialogue-box'),
      portraitFrame: document.getElementById('speaker-portrait-frame'),
      portraitImg: document.getElementById('speaker-portrait-img'),
      speakerName: document.getElementById('speaker-name'),
      speakerElement: document.getElementById('speaker-element'),
      text: document.getElementById('dialogue-text'),
      indicator: document.getElementById('dialogue-next-indicator'),
      btnHide: document.getElementById('btn-dlg-hide'),
      btnRestore: document.getElementById('btn-dlg-restore-ui'),
      btnAuto: document.getElementById('btn-dlg-auto'),
      btnSkip: document.getElementById('btn-dlg-skip'),
      btnLog: document.getElementById('btn-dlg-log'),
      btnSave: document.getElementById('btn-dlg-save'),
      btnSettings: document.getElementById('btn-dlg-settings')
    };

    this.bindEvents();
  }

  bindEvents() {
    this.els.box.addEventListener('click', () => this.handleAdvance());
    this.els.screen.addEventListener('click', (e) => {
      if (this.uiHidden) {
        this.setUiHidden(false);
        return;
      }
      if (e.target.closest('button') || e.target.closest('#dialogue-box') || e.target.closest('#dialogue-choices')) return;
      this.handleAdvance();
    });
    this.els.box.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.handleAdvance();
      }
    });
    this.els.btnHide.addEventListener('click', (e) => {
      e.stopPropagation();
      audio.playClick();
      this.setUiHidden(true);
    });
    this.els.btnRestore.addEventListener('click', (e) => {
      e.stopPropagation();
      audio.playClick();
      this.setUiHidden(false);
    });
    this.els.btnAuto.addEventListener('click', (e) => {
      e.stopPropagation();
      this.autoMode = !this.autoMode;
      this.els.btnAuto.classList.toggle('active', this.autoMode);
      audio.playClick();
      if (this.autoMode && !this.isTyping && !this.waitingChoice) {
        this.scheduleAutoNext();
      }
    });
    this.els.btnSkip.addEventListener('click', (e) => {
      e.stopPropagation();
      audio.playClick();
      this.skipToChoiceOrEnd();
    });
    this.els.btnLog.addEventListener('click', (e) => {
      e.stopPropagation();
      audio.playClick();
      this.cb.openLog();
    });
    this.els.btnSave.addEventListener('click', (e) => {
      e.stopPropagation();
      audio.playClick();
      this.cb.openSave();
    });
    if (this.els.btnSettings) {
      this.els.btnSettings.addEventListener('click', (e) => {
        e.stopPropagation();
        audio.playClick();
        this.cb.openSettings();
      });
    }
  }

  setUiHidden(hidden) {
    this.uiHidden = hidden;
    this.els.box.classList.toggle('hidden', hidden);
    this.els.topbar.classList.toggle('hidden', hidden);
    this.els.btnRestore.classList.toggle('hidden', !hidden);
  }

  playScene(scene, onComplete) {
    this.clearTimers();
    this.waitingChoice = false;
    this.setUiHidden(false);
    this.resetMoodFx();
    this.els.choices.classList.add('hidden');
    this.els.choices.innerHTML = '';

    if (scene.bg) this.els.bg.style.backgroundImage = `url('${scene.bg}')`;
    if (scene.loc) this.els.locTag.textContent = scene.loc;
    if (scene.cg) {
      this.els.cgImg.src = scene.cg;
      this.els.cgLayer.classList.remove('hidden');
    } else {
      this.els.cgLayer.classList.add('hidden');
    }
    if (scene.unlockCg) unlockGalleryItem(scene.unlockCg);

    this.queue = scene.lines.map(l => ({ ...l }));
    this.onComplete = onComplete;
    this.nextNode();
  }

  resetMoodFx() {
    this.els.moodFx.className = 'dialogue-mood-fx';
    this.els.bg.classList.remove('zoom-close');
    this.els.screen.classList.remove('stage-shake');
  }

  applyLineFx(fx) {
    this.resetMoodFx();
    if (!fx) return;
    if (fx === 'shake') {
      void this.els.screen.offsetWidth;
      this.els.screen.classList.add('stage-shake');
      audio.playHit();
    } else if (fx === 'blush') {
      this.els.moodFx.classList.add('mood-blush');
    } else if (fx === 'flash') {
      void this.els.moodFx.offsetWidth;
      this.els.moodFx.classList.add('mood-flash');
      audio.playCombo(3);
    } else if (fx === 'close') {
      this.els.bg.classList.add('zoom-close');
    }
  }

  clearTimers() {
    if (this.typingTimer) { clearInterval(this.typingTimer); this.typingTimer = null; }
    if (this.autoTimer) { clearTimeout(this.autoTimer); this.autoTimer = null; }
  }

  handleAdvance() {
    if (this.waitingChoice || this.uiHidden) return;
    audio.playClick();
    if (this.isTyping) {
      this.clearTimers();
      this.isTyping = false;
      this.els.text.textContent = this.fullText;
      this.els.indicator.style.visibility = 'visible';
      if (this.autoMode) this.scheduleAutoNext();
      return;
    }
    this.nextNode();
  }

  scheduleAutoNext() {
    if (this.autoTimer) clearTimeout(this.autoTimer);
    const settings = this.cb.getSettings ? this.cb.getSettings() : { autoDelay: 1700 };
    this.autoTimer = setTimeout(() => {
      if (this.autoMode && !this.isTyping && !this.waitingChoice) this.nextNode();
    }, settings.autoDelay || 1700);
  }

  skipToChoiceOrEnd() {
    this.clearTimers();
    this.isTyping = false;
    while (this.queue.length > 0) {
      const peek = this.queue[0];
      if (peek.choices) {
        this.nextNode();
        return;
      }
      const line = this.queue.shift();
      if (line.unlockCg) unlockGalleryItem(line.unlockCg);
      this.recordLog(line);
    }
    this.finish();
  }

  nextNode() {
    this.clearTimers();
    if (this.queue.length === 0) {
      this.finish();
      return;
    }

    const node = this.queue.shift();
    if (node.bg) this.els.bg.style.backgroundImage = `url('${node.bg}')`;
    if (node.loc) this.els.locTag.textContent = node.loc;
    if (node.unlockCg) unlockGalleryItem(node.unlockCg);
    if (node.cg) {
      this.els.cgImg.src = node.cg;
      this.els.cgLayer.classList.remove('hidden');
    } else if (node.cg === null) {
      this.els.cgLayer.classList.add('hidden');
    }

    if (node.choices) {
      this.renderChoices(node);
      return;
    }
    this.renderLine(node);
  }

  renderLine(node) {
    this.applyLineFx(node.fx);

    // 商业级立绘平滑复用（按 data-char-id diff，避免连续对话销毁重建造成呼吸跳变与闪烁）
    const nextIds = (node.sprites && node.sprites.length > 0) ? node.sprites : [];
    const existingNodes = Array.from(this.els.sprites.querySelectorAll('img.vn-sprite'));
    const existingIds = existingNodes.map(el => el.dataset.charId);
    const sameRoster = existingIds.length === nextIds.length && existingIds.every((id, i) => id === nextIds[i]);

    if (!sameRoster) {
      const prevMap = new Map(existingNodes.map(el => [el.dataset.charId, el]));
      this.els.sprites.innerHTML = '';
      nextIds.forEach(charId => {
        const tpl = CHARACTER_TEMPLATES[charId];
        if (!tpl) return;
        let img = prevMap.get(charId);
        if (!img) {
          img = document.createElement('img');
          img.src = tpl.sprite;
          img.alt = tpl.name;
          img.dataset.charId = charId;
          img.className = 'vn-sprite vn-enter';
          img.addEventListener('animationend', () => img.classList.remove('vn-enter'), { once: true });
        }
        this.els.sprites.appendChild(img);
      });
    }

    Array.from(this.els.sprites.querySelectorAll('img.vn-sprite')).forEach(img => {
      const charId = img.dataset.charId;
      img.classList.remove('speaking', 'dimmed', 'sprite-hop', 'sprite-close');
      if (node.speaker === charId) {
        img.classList.add('speaking');
        if (node.fx === 'hop') {
          void img.offsetWidth;
          img.classList.add('sprite-hop');
        }
        if (node.fx === 'close') img.classList.add('sprite-close');
      } else if (node.speaker && node.speaker !== 'narrator') {
        img.classList.add('dimmed');
      }
    });

    // 渲染名牌、五行徽记与经典左侧副头像玉框
    const tpl = CHARACTER_TEMPLATES[node.speaker];
    if (tpl) {
      this.els.speakerName.textContent = tpl.name;
      this.els.speakerName.classList.remove('narrator');
      const elInfo = ELEMENTS[tpl.element];
      this.els.speakerElement.textContent = elInfo.name;
      this.els.speakerElement.className = `speaker-element ${elInfo.css}`;
      this.els.portraitImg.src = tpl.sprite;
      this.els.portraitImg.alt = tpl.name;
      this.els.portraitFrame.style.borderColor = elInfo.color;
      this.els.portraitFrame.classList.remove('hidden');
    } else if (node.speaker === 'custom') {
      this.els.speakerName.textContent = node.speakerName || '江湖人物';
      this.els.speakerName.classList.remove('narrator');
      this.els.speakerElement.className = 'speaker-element hidden';
      this.els.portraitFrame.classList.add('hidden');
    } else {
      this.els.speakerName.textContent = '旁白';
      this.els.speakerName.classList.add('narrator');
      this.els.speakerElement.className = 'speaker-element hidden';
      this.els.portraitFrame.classList.add('hidden');
    }

    this.recordLog(node);

    this.fullText = node.text || '';
    this.els.text.textContent = '';
    this.isTyping = true;
    this.els.indicator.style.visibility = 'hidden';

    const settings = this.cb.getSettings ? this.cb.getSettings() : { textSpeed: 22 };
    const speedMs = settings.textSpeed ?? 22;

    if (speedMs <= 2) {
      this.isTyping = false;
      this.els.text.textContent = this.fullText;
      this.els.indicator.style.visibility = 'visible';
      if (this.autoMode) this.scheduleAutoNext();
      return;
    }

    let idx = 0;
    this.typingTimer = setInterval(() => {
      idx++;
      this.els.text.textContent = this.fullText.slice(0, idx);
      if (idx >= this.fullText.length) {
        this.clearTimers();
        this.isTyping = false;
        this.els.indicator.style.visibility = 'visible';
        if (this.autoMode) this.scheduleAutoNext();
      }
    }, speedMs);
  }

  renderChoices(node) {
    this.waitingChoice = true;
    this.els.speakerName.textContent = '心意抉择';
    this.els.speakerName.classList.add('narrator');
    this.els.speakerElement.className = 'speaker-element hidden';
    this.els.portraitFrame.classList.add('hidden');
    this.els.text.textContent = node.choicePrompt || '请选择你的回应：';
    this.els.indicator.style.visibility = 'hidden';

    this.els.choices.innerHTML = '';
    node.choices.forEach(ch => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = ch.label;
      btn.addEventListener('click', () => {
        audio.playClick();
        this.applyEffects(ch.effects);
        this.waitingChoice = false;
        this.els.choices.classList.add('hidden');
        this.els.choices.innerHTML = '';
        if (ch.nextLines && ch.nextLines.length > 0) {
          this.queue = [...ch.nextLines.map(l => ({ ...l })), ...this.queue];
        }
        this.nextNode();
      });
      this.els.choices.appendChild(btn);
    });

    this.els.choices.classList.remove('hidden');
  }

  applyEffects(effects) {
    if (!effects) return;
    const state = this.cb.getState();

    if (effects.affinity) {
      let hasPositive = false;
      Object.entries(effects.affinity).forEach(([targetId, delta]) => {
        changeAffinity(state, targetId, delta);
        const name = CHARACTER_TEMPLATES[targetId]?.name || targetId;
        if (delta > 0) {
          hasPositive = true;
          this.cb.showToast(`${name} 好感度 +${delta} ♥`, 'love');
        } else if (delta < 0) {
          this.cb.showToast(`${name} 好感度 ${delta}`, 'default');
        }
      });
      if (hasPositive) audio.playLove();
    }

    if (effects.gold) {
      state.gold = Math.max(0, state.gold + effects.gold);
      this.cb.showToast(
        effects.gold > 0 ? `获得银两 +${effects.gold} 两` : `支出银两 ${Math.abs(effects.gold)} 两`,
        'gold'
      );
    }

    if (effects.flag) state.flags[effects.flag] = true;
    if (effects.unlockCg) unlockGalleryItem(effects.unlockCg);
  }

  recordLog(node) {
    if (!node.text) return;
    const state = this.cb.getState();
    const speaker = CHARACTER_TEMPLATES[node.speaker]?.name
      || (node.speaker === 'custom' ? node.speakerName : '旁白');
    state.dialogueLog.push({ speaker, text: node.text });
    if (state.dialogueLog.length > 80) state.dialogueLog.shift();
  }

  finish() {
    this.clearTimers();
    this.waitingChoice = false;
    this.autoMode = false;
    this.setUiHidden(false);
    this.resetMoodFx();
    this.els.btnAuto.classList.remove('active');
    const cb = this.onComplete;
    this.onComplete = null;
    if (cb) cb();
  }
}
