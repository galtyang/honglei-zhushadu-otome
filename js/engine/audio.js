/**
 * 国风五声音阶（宫商角徵羽）Web Audio 轻量合成音效与配乐模块
 */

class GuofengAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmTimer = null;
    this.bgmMode = 'town';
    this.stepIndex = 0;

    this.scales = {
      town:    [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 440.00, 392.00, 329.63, 293.66, 392.00, 329.63],
      romance: [329.63, 392.00, 440.00, 523.25, 587.33, 523.25, 440.00, 392.00, 329.63, 293.66, 329.63, 440.00],
      battle:  [220.00, 261.63, 329.63, 293.66, 392.00, 440.00, 329.63, 523.25, 440.00, 392.00, 329.63, 293.66]
    };
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stopBgm();
    } else {
      this.init();
      this.startBgm(this.bgmMode);
      this.playClick();
    }
    return this.enabled;
  }

  pluck(freq, duration = 0.75, volume = 0.055, type = 'triangle') {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  startBgm(mode = 'town') {
    this.bgmMode = mode;
    if (!this.enabled) return;
    this.stopBgm();
    const interval = mode === 'battle' ? 420 : mode === 'romance' ? 760 : 660;
    this.bgmTimer = setInterval(() => {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const notes = this.scales[this.bgmMode] || this.scales.town;
      const freq = notes[this.stepIndex % notes.length];
      this.pluck(freq, mode === 'battle' ? 0.36 : 0.9, mode === 'battle' ? 0.04 : 0.032, 'triangle');
      if (this.stepIndex % 4 === 0) {
        this.pluck(freq / 2, 1.1, 0.025, 'sine');
      }
      this.stepIndex++;
    }, interval);
  }

  stopBgm() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  playClick() { this.pluck(523.25, 0.14, 0.06, 'sine'); }

  playLove() {
    this.pluck(523.25, 0.25, 0.07, 'sine');
    setTimeout(() => this.pluck(659.25, 0.35, 0.07, 'sine'), 90);
    setTimeout(() => this.pluck(783.99, 0.5, 0.065, 'triangle'), 180);
  }

  playHit() { this.pluck(146.83, 0.18, 0.10, 'sawtooth'); }

  playCombo(comboCount) {
    const base = [392.00, 440.00, 523.25, 587.33, 659.25];
    const idx = Math.min(base.length - 1, Math.max(0, comboCount - 1));
    this.pluck(base[idx], 0.32, 0.09, 'triangle');
    setTimeout(() => this.pluck(base[idx] * 1.25, 0.42, 0.08, 'sine'), 75);
  }

  playHeal() {
    this.pluck(440.00, 0.3, 0.06, 'sine');
    setTimeout(() => this.pluck(587.33, 0.42, 0.06, 'sine'), 100);
  }

  playLevelUp() {
    const chord = [261.63, 329.63, 392.00, 523.25, 659.25];
    chord.forEach((f, i) => {
      setTimeout(() => this.pluck(f, 0.6, 0.075, 'triangle'), i * 85);
    });
  }
}

export const audio = new GuofengAudio();
