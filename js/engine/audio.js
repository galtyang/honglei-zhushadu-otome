/**
 * 多声部国风实时编曲与音效引擎（古筝拨弦 + 箫韵垫底 + 战鼓脉冲）
 * 支持 BGM 与 SFX 独立音量控制
 */

class GuofengAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmVolume = 0.65; // 0..1
    this.sfxVolume = 0.80; // 0..1
    this.bgmTimer = null;
    this.bgmMode = 'town';
    this.stepIndex = 0;

    // 经典五声音阶多小节旋律（宫商角徵羽）
    this.melodies = {
      town: [
        329.63, 392.00, 440.00, 523.25, 440.00, 392.00, 329.63, 293.66,
        261.63, 293.66, 329.63, 392.00, 329.63, 293.66, 261.63, 0
      ],
      romance: [
        392.00, 440.00, 523.25, 587.33, 659.25, 587.33, 523.25, 440.00,
        392.00, 329.63, 392.00, 440.00, 523.25, 440.00, 392.00, 0
      ],
      battle: [
        220.00, 261.63, 329.63, 392.00, 440.00, 392.00, 329.63, 293.66,
        220.00, 329.63, 440.00, 523.25, 440.00, 392.00, 329.63, 261.63
      ]
    };

    this.bassLine = {
      town:    [130.81, 0, 196.00, 0, 146.83, 0, 164.81, 0],
      romance: [164.81, 0, 220.00, 0, 196.00, 0, 146.83, 0],
      battle:  [110.00, 110.00, 130.81, 0, 146.83, 146.83, 164.81, 0]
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

  setVolumes(bgmVol, sfxVol) {
    this.bgmVolume = Math.max(0, Math.min(1, bgmVol));
    this.sfxVolume = Math.max(0, Math.min(1, sfxVol));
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

  /** 古筝泛音拨弦 + 柔和 16-bit 晶体泛音（HD-2D 复古交响听感） */
  pluck(freq, duration = 0.85, volume = 0.05, type = 'triangle', isSfx = false, chipSparkle = false) {
    if (!this.enabled || !freq) return;
    const scale = isSfx ? this.sfxVolume : this.bgmVolume;
    if (scale <= 0.005) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    const peak = Math.max(0.0002, volume * scale);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);

    // 16-bit 像素晶体高八度微泛音（极轻、不刺耳，营造八方旅人/星之海质感）
    if (chipSparkle) {
      const chipOsc = this.ctx.createOscillator();
      const chipGain = this.ctx.createGain();
      chipOsc.type = 'square';
      chipOsc.frequency.setValueAtTime(freq * 2, now);
      const chipPeak = Math.max(0.0001, peak * 0.14);
      chipGain.gain.setValueAtTime(0.0001, now);
      chipGain.gain.linearRampToValueAtTime(chipPeak, now + 0.008);
      chipGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.min(0.18, duration * 0.45));
      chipOsc.connect(chipGain);
      chipGain.connect(this.ctx.destination);
      chipOsc.start(now);
      chipOsc.stop(now + Math.min(0.22, duration * 0.5));
    }
  }

  /** 柔音竹箫长音铺底 */
  flutePad(freq, duration = 1.6, volume = 0.022) {
    if (!this.enabled || !freq || this.bgmVolume <= 0.005) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const peak = volume * this.bgmVolume;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.32);
    gain.gain.linearRampToValueAtTime(peak * 0.75, now + duration * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  /** 战斗低频堂鼓 */
  drumBeat(volume = 0.075) {
    if (!this.enabled || this.bgmVolume <= 0.005) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.exponentialRampToValueAtTime(46, now + 0.16);

    const peak = volume * this.bgmVolume;
    gain.gain.setValueAtTime(peak, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  startBgm(mode = 'town') {
    this.bgmMode = mode;
    if (!this.enabled) return;
    this.stopBgm();
    const interval = mode === 'battle' ? 350 : mode === 'romance' ? 680 : 580;

    this.bgmTimer = setInterval(() => {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const mel = this.melodies[this.bgmMode] || this.melodies.town;
      const bass = this.bassLine[this.bgmMode] || this.bassLine.town;

      const mNote = mel[this.stepIndex % mel.length];
      const bNote = bass[this.stepIndex % bass.length];

      if (mNote) {
        this.pluck(mNote, mode === 'battle' ? 0.34 : 1.05, mode === 'battle' ? 0.036 : 0.034, 'triangle', false, mode === 'battle' || this.stepIndex % 2 === 0);
      }
      if (bNote) {
        this.pluck(bNote, 1.15, 0.026, 'sine', false);
      }
      if (mode === 'battle' && this.stepIndex % 2 === 0) {
        this.drumBeat(this.stepIndex % 4 === 0 ? 0.08 : 0.045);
      } else if (mode !== 'battle' && this.stepIndex % 8 === 0 && mNote) {
        this.flutePad(mNote * 0.5, 2.2, 0.022);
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

  playClick() { this.pluck(523.25, 0.10, 0.052, 'triangle', true, true); }

  playHover() { this.pluck(659.25, 0.07, 0.02, 'sine', true); }

  playLove() {
    this.pluck(523.25, 0.26, 0.065, 'sine', true);
    setTimeout(() => this.pluck(659.25, 0.36, 0.065, 'sine', true), 90);
    setTimeout(() => this.pluck(783.99, 0.55, 0.06, 'triangle', true), 180);
  }

  playHit() {
    this.pluck(146.83, 0.16, 0.095, 'sawtooth', true);
    setTimeout(() => this.pluck(98.00, 0.18, 0.07, 'triangle', true), 30);
  }

  playCombo(comboCount) {
    const base = [392.00, 440.00, 523.25, 587.33, 659.25];
    const idx = Math.min(base.length - 1, Math.max(0, comboCount - 1));
    this.pluck(base[idx], 0.34, 0.09, 'triangle', true);
    setTimeout(() => this.pluck(base[idx] * 1.25, 0.44, 0.085, 'sine', true), 70);
    if (comboCount >= 3) {
      setTimeout(() => this.pluck(base[idx] * 1.5, 0.52, 0.075, 'triangle', true), 140);
    }
  }

  playHeal() {
    this.pluck(440.00, 0.32, 0.058, 'sine', true);
    setTimeout(() => this.pluck(587.33, 0.44, 0.058, 'sine', true), 95);
    setTimeout(() => this.pluck(880.00, 0.52, 0.042, 'sine', true), 190);
  }

  playLevelUp() {
    const chord = [261.63, 329.63, 392.00, 523.25, 659.25];
    chord.forEach((f, i) => {
      setTimeout(() => this.pluck(f, 0.65, 0.075, 'triangle', true), i * 80);
    });
  }

  /** 破锋斩击音效（完美破锋附加低音轰鸣与剑鸣） */
  playSlash(isPerfect = false) {
    this.drumBeat(isPerfect ? 0.16 : 0.09);
    this.pluck(isPerfect ? 220 : 175, 0.14, isPerfect ? 0.12 : 0.08, 'sawtooth', true);
    if (isPerfect) {
      setTimeout(() => this.pluck(880, 0.28, 0.095, 'triangle', true), 25);
      setTimeout(() => this.pluck(1318.5, 0.36, 0.07, 'sine', true), 55);
    }
  }

  /** 见切弹反：清脆金属双泛音“叮锵——” */
  playParry() {
    this.pluck(1174.66, 0.42, 0.12, 'triangle', true);
    this.pluck(1760.0, 0.36, 0.095, 'sine', true);
    setTimeout(() => this.pluck(2349.32, 0.32, 0.065, 'sine', true), 24);
    this.drumBeat(0.11);
  }

  /** 架势破防 / 破阵碎盾沉重震响 */
  playBreak() {
    this.drumBeat(0.22);
    this.pluck(110, 0.45, 0.14, 'sawtooth', true);
    setTimeout(() => this.pluck(587.33, 0.42, 0.09, 'triangle', true), 45);
    setTimeout(() => this.pluck(880, 0.55, 0.085, 'sine', true), 95);
  }

  /** 男主全屏斜切 Cut-in 凌厉古筝扫弦 */
  playCutIn() {
    const arpeggio = [392.0, 493.88, 587.33, 783.99, 987.77];
    arpeggio.forEach((f, i) => {
      setTimeout(() => this.pluck(f, 0.35, 0.075, 'triangle', true), i * 28);
    });
  }

  /** 敌方【危】出招预警低鸣 */
  playWarn() {
    this.pluck(246.94, 0.22, 0.08, 'sawtooth', true);
    setTimeout(() => this.pluck(185.0, 0.26, 0.075, 'triangle', true), 110);
  }
}

export const audio = new GuofengAudio();
