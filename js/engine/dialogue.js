/**
 * AVG 视觉小说对话引擎（支持点击画面任意位置推进、打字机、立绘高亮与分支好感）
 */

import { CHARACTER_TEMPLATES, ELEMENTS } from '../data/characters.js';
import { changeAffinity, unlockGalleryItem } from './state.js';
import { audio } from './audio.js';

export class DialogueEngine {
  constructor(callbacks) {
    this.cb = callbacks;
    this.queue = [];
    this.onComplete = null;
    this.typingTimer = null;
    this.autoTimer = null;
    this.isTyping = false;
    this.fullText = '';
    this.autoMode = false;
    this.waitingChoice = false;

    this.els = {
      screen: document.getElementById('screen-dialogue'),
      bg: document.getElementById('dialogue-bg'),
      cgLayer: document.getElementById('dialogue-cg-layer'),
      cgImg: document.getElementById('dialogue-cg-img'),
      sprites: document.getElementById('dialogue-sprites'),
      locTag: document.getElementById('dialogue-location-tag'),
      choices: document.getElementById('dialogue-choices'),
      box: document.getElementById('dialogue-box'),
      speakerName: document.getElementById('speaker-name'),
      speakerElement: document.getElementById('speaker-element'),
      text: document.getElementById('dialogue-text'),
      indicator: document.getElementById('dialogue-next-indicator'),
      btnAuto: document.getElementById('btn-dlg-auto'),
      btnSkip: document.getElementById('btn-dlg-skip'),
      btnLog: document.getElementById('btn-dlg-log'),
      btnSave: document.getElementById('btn-dlg-save')
    };

    this.bindEvents();
  }

  bindEvents() {
    this.els.box.addEventListener('click', () => this.handleAdvance());
    this.els.screen.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('#dialogue-box') || e.target.closest('#dialogue-choices')) return;
      this.handleAdvance();
    });
    this.els.box.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.handleAdvance();
      }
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
  }

  playScene(scene, onComplete) {
    this.clearTimers();
    this.waitingChoice = false;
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

  clearTimers() {
    if (this.typingTimer) { clearInterval(this.typingTimer); this.typingTimer = null; }
    if (this.autoTimer) { clearTimeout(this.autoTimer); this.autoTimer = null; }
  }

  handleAdvance() {
    if (this.waitingChoice) return;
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
    this.autoTimer = setTimeout(() => {
      if (this.autoMode && !this.isTyping && !this.waitingChoice) this.nextNode();
    }, 1700);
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
    this.els.sprites.innerHTML = '';
    if (node.sprites && node.sprites.length > 0) {
      node.sprites.forEach(charId => {
        const tpl = CHARACTER_TEMPLATES[charId];
        if (!tpl) return;
        const img = document.createElement('img');
        img.src = tpl.sprite;
        img.alt = tpl.name;
        img.className = 'vn-sprite';
        if (node.speaker === charId) img.classList.add('speaking');
        else if (node.speaker && node.speaker !== 'narrator') img.classList.add('dimmed');
        this.els.sprites.appendChild(img);
      });
    }

    const tpl = CHARACTER_TEMPLATES[node.speaker];
    if (tpl) {
      this.els.speakerName.textContent = tpl.name;
      this.els.speakerName.classList.remove('narrator');
      const elInfo = ELEMENTS[tpl.element];
      this.els.speakerElement.textContent = elInfo.name;
      this.els.speakerElement.className = `speaker-element ${elInfo.css}`;
    } else if (node.speaker === 'custom') {
      this.els.speakerName.textContent = node.speakerName || '江湖人物';
      this.els.speakerName.classList.remove('narrator');
      this.els.speakerElement.className = 'speaker-element hidden';
    } else {
      this.els.speakerName.textContent = '旁白';
      this.els.speakerName.classList.add('narrator');
      this.els.speakerElement.className = 'speaker-element hidden';
    }

    this.recordLog(node);

    this.fullText = node.text || '';
    this.els.text.textContent = '';
    this.isTyping = true;
    this.els.indicator.style.visibility = 'hidden';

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
    }, 24);
  }

  renderChoices(node) {
    this.waitingChoice = true;
    this.els.speakerName.textContent = '抉择';
    this.els.speakerName.classList.add('narrator');
    this.els.speakerElement.className = 'speaker-element hidden';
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
    this.els.btnAuto.classList.remove('active');
    const cb = this.onComplete;
    this.onComplete = null;
    if (cb) cb();
  }
}
