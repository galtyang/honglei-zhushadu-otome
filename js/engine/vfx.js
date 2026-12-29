/**
 * 60fps Canvas 全屏水墨刀光、金铁弹反火星与五行爆裂特效引擎
 * 专为【全屏水墨擂台 · 即时破锋弹反 × 五行合击】打造真实动作打击感
 */

export class BattleVfx {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.particles = [];
    this.slashes = [];
    this.rings = [];
    this.flashes = [];
    this.running = false;
    this.rafId = null;

    if (this.canvas) {
      this.resize();
      window.addEventListener('resize', () => this.resize());
    }
  }

  resize() {
    if (!this.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.canvas.width = w * dpr;
    this.canvas.height = h * dpr;
    if (this.ctx) this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  startLoop() {
    if (this.running || !this.ctx) return;
    this.running = true;
    const step = () => {
      if (!this.running) return;
      this.updateAndDraw();
      if (
        this.particles.length === 0 &&
        this.slashes.length === 0 &&
        this.rings.length === 0 &&
        this.flashes.length === 0
      ) {
        this.running = false;
        this.ctx.clearRect(0, 0, this.canvas.clientWidth, this.canvas.clientHeight);
        return;
      }
      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);
  }

  getCenterOfElement(selector) {
    const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
    if (!el || !this.canvas) return { x: window.innerWidth * 0.5, y: window.innerHeight * 0.42 };
    const rect = el.getBoundingClientRect();
    const cRect = this.canvas.getBoundingClientRect();
    return {
      x: rect.left - cRect.left + rect.width * 0.5,
      y: rect.top - cRect.top + rect.height * 0.45
    };
  }

  getPalette(element) {
    return {
      wood:  ['#54a876', '#8fe3b1', '#e0ffeb'],
      fire:  ['#e05644', '#ff8c42', '#fff0a6'],
      earth: ['#d19b4a', '#f2c777', '#fff4cc'],
      metal: ['#e3cb73', '#fff4ba', '#ffffff'],
      water: ['#5596c9', '#8cd3ff', '#e8f9ff'],
      none:  ['#d8e8f5', '#ffffff', '#9cb4cc'],
      heal:  ['#58c98a', '#a8f5c7', '#ffeaa7']
    }[element] || ['#e05644', '#ffd37a', '#ffffff'];
  }

  /** 破锋重斩 + 五行爆裂（isPerfect 时触发全屏水墨刀光与闪白冲击） */
  slashImpact(selector, element = 'fire', isPerfect = false, comboCount = 1) {
    if (!this.ctx) return;
    this.resize();
    const { x, y } = this.getCenterOfElement(selector);
    const palette = this.getPalette(element);

    // 1. 完美破锋或高连击触发瞬间画面亮白微闪
    if (isPerfect || comboCount >= 2) {
      this.flashes.push({
        color: isPerfect ? '#fff4d2' : palette[1],
        alpha: isPerfect ? 0.32 : 0.18,
        decay: 0.045
      });
    }

    // 2. 巨型斜向水墨剑气斩痕（核心白亮刃芒 + 外缘五行辉光）
    const slashCount = isPerfect ? (comboCount >= 2 ? 3 : 2) : 1;
    for (let s = 0; s < slashCount; s++) {
      this.slashes.push({
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 22,
        angle: (-0.52 + s * 0.92) + (Math.random() - 0.5) * 0.25,
        length: (isPerfect ? 340 : 210) + comboCount * 30,
        width: isPerfect ? 12 : 7,
        color: palette[1],
        glow: palette[0],
        life: 1.0,
        decay: isPerfect ? 0.055 : 0.075
      });
    }

    // 3. 扩散灵纹冲击波
    const ringCount = isPerfect || comboCount >= 2 ? 2 : 1;
    for (let r = 0; r < ringCount; r++) {
      this.rings.push({
        x, y,
        radius: 16 + r * 20,
        maxRadius: (isPerfect ? 185 : 115) + r * 48 + comboCount * 16,
        color: palette[r % palette.length],
        alpha: 0.95,
        lineWidth: isPerfect ? 4.5 : 2.6
      });
    }

    // 4. 高速飞溅五行粒子
    const count = (isPerfect ? 46 : 24) + comboCount * 6;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = (isPerfect ? 4.2 : 2.8) + Math.random() * (isPerfect ? 9.5 : 5.5);
      this.particles.push({
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 28,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isPerfect ? 1.2 : 0),
        gravity: 0.14,
        size: 3 + Math.random() * (isPerfect ? 6.5 : 4.2),
        color: palette[i % palette.length],
        shape: element === 'wood' ? 'leaf' : element === 'water' ? 'star' : 'spark',
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        life: 1.0,
        decay: 0.022 + Math.random() * 0.018
      });
    }

    this.startLoop();
  }

  /** 兼容旧调用 */
  burst(selector, element = 'fire', comboCount = 1) {
    if (element === 'heal') {
      this.healGlow(selector);
      return;
    }
    this.slashImpact(selector, element, comboCount >= 2, comboCount);
  }

  /** 甘露治疗上升星光 */
  healGlow(selector) {
    if (!this.ctx) return;
    this.resize();
    const { x, y } = this.getCenterOfElement(selector);
    const palette = this.getPalette('heal');
    this.rings.push({ x, y, radius: 14, maxRadius: 120, color: palette[1], alpha: 0.85, lineWidth: 3 });
    for (let i = 0; i < 28; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 90,
        y: y + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(1.8 + Math.random() * 3.4),
        gravity: 0,
        size: 3.5 + Math.random() * 4.5,
        color: palette[i % palette.length],
        shape: 'star',
        rot: 0,
        vrot: 0.06,
        life: 1.0,
        decay: 0.02 + Math.random() * 0.015
      });
    }
    this.startLoop();
  }

  /** 见切弹反：清脆金铁交鸣 + 十字星芒 + 36颗重力铁花四溅 */
  parrySparks(selector) {
    if (!this.ctx) return;
    this.resize();
    const { x, y } = this.getCenterOfElement(selector);

    this.flashes.push({ color: '#ffeaa0', alpha: 0.36, decay: 0.06 });
    this.rings.push({ x, y, radius: 12, maxRadius: 170, color: '#ffe48a', alpha: 1.0, lineWidth: 5 });
    this.rings.push({ x, y, radius: 24, maxRadius: 230, color: '#ff9642', alpha: 0.8, lineWidth: 2.5 });

    // 十字金芒
    this.slashes.push({ x, y, angle: 0, length: 240, width: 8, color: '#ffffff', glow: '#ffd666', life: 1.0, decay: 0.08 });
    this.slashes.push({ x, y, angle: Math.PI / 2, length: 200, width: 7, color: '#ffffff', glow: '#ffd666', life: 1.0, decay: 0.08 });

    for (let i = 0; i < 40; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 4.5 + Math.random() * 11;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 2.2,
        gravity: 0.28,
        size: 2.5 + Math.random() * 4,
        color: i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? '#ffe07d' : '#ff8c38',
        shape: 'spark',
        rot: a,
        vrot: 0,
        life: 1.0,
        decay: 0.024 + Math.random() * 0.022
      });
    }

    this.startLoop();
  }

  /** 架势破防 / 破阵碎盾震撼爆裂 */
  breakBurst(selector) {
    if (!this.ctx) return;
    this.resize();
    const { x, y } = this.getCenterOfElement(selector);

    this.flashes.push({ color: '#ffae52', alpha: 0.42, decay: 0.04 });
    this.rings.push({ x, y, radius: 18, maxRadius: 260, color: '#ffd86b', alpha: 1.0, lineWidth: 6 });
    this.rings.push({ x, y, radius: 32, maxRadius: 320, color: '#e0463a', alpha: 0.9, lineWidth: 3.5 });

    for (let i = 0; i < 52; i++) {
      const a = (Math.PI * 2 * i) / 52 + (Math.random() - 0.5) * 0.2;
      const spd = 5 + Math.random() * 10;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        gravity: 0.16,
        size: 4 + Math.random() * 6,
        color: i % 2 === 0 ? '#ffe58f' : '#ff5f4d',
        shape: 'star',
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1.0,
        decay: 0.018 + Math.random() * 0.016
      });
    }

    this.startLoop();
  }

  updateAndDraw() {
    const ctx = this.ctx;
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);

    // 1. 全屏微闪冲击层
    for (let i = this.flashes.length - 1; i >= 0; i--) {
      const f = this.flashes[i];
      f.alpha -= f.decay;
      if (f.alpha <= 0) {
        this.flashes.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = f.alpha;
      ctx.fillStyle = f.color;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // 2. 扩散灵纹光环
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.radius += (r.maxRadius - r.radius) * 0.2;
      r.alpha -= 0.042;
      if (r.alpha <= 0.02) {
        this.rings.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = r.alpha;
      ctx.strokeStyle = r.color;
      ctx.shadowColor = r.color;
      ctx.shadowBlur = 14;
      ctx.lineWidth = r.lineWidth;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 3. 双层水墨剑气斩痕（外辉光 + 内白刃芒）
    for (let i = this.slashes.length - 1; i >= 0; i--) {
      const s = this.slashes[i];
      s.life -= s.decay || 0.07;
      if (s.life <= 0) {
        this.slashes.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.globalAlpha = s.life;
      ctx.lineCap = 'round';
      // 外刃辉光
      ctx.shadowColor = s.glow;
      ctx.shadowBlur = 22;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = (s.width || 8) * s.life;
      ctx.beginPath();
      ctx.moveTo(-s.length * 0.55, -14);
      ctx.quadraticCurveTo(0, 16, s.length * 0.55, -10);
      ctx.stroke();
      // 中心白亮寒芒
      ctx.shadowBlur = 6;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = Math.max(1.5, (s.width || 8) * 0.38 * s.life);
      ctx.stroke();
      ctx.restore();
    }

    // 4. 粒子系统
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.94;
      p.vy = p.vy * 0.94 + (p.gravity || 0);
      p.rot += p.vrot;
      p.life -= p.decay;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      if (p.shape === 'leaf') {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'star') {
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size * 0.34, -p.size * 0.34);
        ctx.lineTo(p.size, 0);
        ctx.lineTo(p.size * 0.34, p.size * 0.34);
        ctx.lineTo(0, p.size);
        ctx.lineTo(-p.size * 0.34, p.size * 0.34);
        ctx.lineTo(-p.size, 0);
        ctx.lineTo(-p.size * 0.34, -p.size * 0.34);
        ctx.closePath();
        ctx.fill();
      } else {
        // 火星拉长拖尾感
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 1.5, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}
