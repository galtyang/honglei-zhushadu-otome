/**
 * 60fps HD-2D 像素辉光特效引擎（Retro Pixel Core × Modern HD Bloom）
 * 专为【HD-2D 3D透视像素擂台 · 破锋斩QTE × 见切弹反 × 巨型像素Boss】打造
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
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.ctx.imageSmoothingEnabled = false;
    }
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
    if (!el || !this.canvas) return { x: window.innerWidth * 0.62, y: window.innerHeight * 0.44 };
    const rect = el.getBoundingClientRect();
    const cRect = this.canvas.getBoundingClientRect();
    return {
      x: rect.left - cRect.left + rect.width * 0.5,
      y: rect.top - cRect.top + rect.height * 0.46
    };
  }

  getPalette(element) {
    return {
      wood:  ['#48b572', '#8cf5b0', '#e6ffef'],
      fire:  ['#e34f3d', '#ff9642', '#fff3ad'],
      earth: ['#d69c42', '#f7cf79', '#fff6d1'],
      metal: ['#ebd273', '#fff4ba', '#ffffff'],
      water: ['#4b97d6', '#8cd9ff', '#ebfbff'],
      none:  ['#c9e0f5', '#ffffff', '#8faec9'],
      heal:  ['#4ecc84', '#a8f8c8', '#fff0b3']
    }[element] || ['#e34f3d', '#ffd67a', '#ffffff'];
  }

  /** HD-2D 破锋像素刃芒 + Bloom 爆发 */
  slashImpact(selector, element = 'fire', isPerfect = false, comboCount = 1) {
    if (!this.ctx) return;
    this.resize();
    const { x, y } = this.getCenterOfElement(selector);
    const palette = this.getPalette(element);

    if (isPerfect || comboCount >= 2) {
      this.flashes.push({
        color: isPerfect ? '#fff4d2' : palette[1],
        alpha: isPerfect ? 0.30 : 0.16,
        decay: 0.048
      });
    }

    // 阶梯像素剑气斩痕
    const slashCount = isPerfect ? (comboCount >= 2 ? 3 : 2) : 1;
    for (let s = 0; s < slashCount; s++) {
      this.slashes.push({
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 22,
        angle: (-0.54 + s * 0.94) + (Math.random() - 0.5) * 0.22,
        length: (isPerfect ? 320 : 200) + comboCount * 28,
        width: isPerfect ? 12 : 8,
        color: palette[1],
        glow: palette[0],
        life: 1.0,
        decay: isPerfect ? 0.056 : 0.078
      });
    }

    // 像素八角扩散冲击波
    const ringCount = isPerfect || comboCount >= 2 ? 2 : 1;
    for (let r = 0; r < ringCount; r++) {
      this.rings.push({
        x, y,
        radius: 14 + r * 18,
        maxRadius: (isPerfect ? 175 : 110) + r * 44 + comboCount * 14,
        color: palette[r % palette.length],
        alpha: 0.96,
        lineWidth: isPerfect ? 4 : 3
      });
    }

    // 高速飞溅硬边像素火花（带高清 Bloom 拖尾）
    const count = (isPerfect ? 48 : 26) + comboCount * 6;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.42;
      const speed = (isPerfect ? 4.4 : 2.8) + Math.random() * (isPerfect ? 9.2 : 5.2);
      this.particles.push({
        x: x + (Math.random() - 0.5) * 24,
        y: y + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isPerfect ? 1.4 : 0),
        gravity: 0.16,
        size: isPerfect ? (Math.random() < 0.4 ? 8 : 5) : 4,
        color: palette[i % palette.length],
        shape: i % 5 === 0 ? 'pxCross' : 'pxSquare',
        life: 1.0,
        decay: 0.022 + Math.random() * 0.018
      });
    }

    this.startLoop();
  }

  burst(selector, element = 'fire', comboCount = 1) {
    if (element === 'heal') {
      this.healGlow(selector);
      return;
    }
    this.slashImpact(selector, element, comboCount >= 2, comboCount);
  }

  /** HD-2D 甘露上升像素十字星光 */
  healGlow(selector) {
    if (!this.ctx) return;
    this.resize();
    const { x, y } = this.getCenterOfElement(selector);
    const palette = this.getPalette('heal');
    this.rings.push({ x, y, radius: 14, maxRadius: 115, color: palette[1], alpha: 0.88, lineWidth: 3 });
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 90,
        y: y + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -(1.8 + Math.random() * 3.2),
        gravity: 0,
        size: i % 3 === 0 ? 7 : 4,
        color: palette[i % palette.length],
        shape: i % 2 === 0 ? 'pxCross' : 'pxSquare',
        life: 1.0,
        decay: 0.02 + Math.random() * 0.015
      });
    }
    this.startLoop();
  }

  /** 见切弹反：像素十字金芒 + 42 颗重力像素铁花四溅 */
  parrySparks(selector) {
    if (!this.ctx) return;
    this.resize();
    const { x, y } = this.getCenterOfElement(selector);

    this.flashes.push({ color: '#ffeda6', alpha: 0.36, decay: 0.06 });
    this.rings.push({ x, y, radius: 12, maxRadius: 165, color: '#ffe58c', alpha: 1.0, lineWidth: 5 });
    this.rings.push({ x, y, radius: 24, maxRadius: 225, color: '#ff9642', alpha: 0.82, lineWidth: 3 });

    // 十字像素金芒
    this.slashes.push({ x, y, angle: 0, length: 240, width: 8, color: '#ffffff', glow: '#ffd666', life: 1.0, decay: 0.08 });
    this.slashes.push({ x, y, angle: Math.PI / 2, length: 200, width: 8, color: '#ffffff', glow: '#ffd666', life: 1.0, decay: 0.08 });

    for (let i = 0; i < 42; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 4.5 + Math.random() * 11;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 2.4,
        gravity: 0.28,
        size: i % 4 === 0 ? 6 : 4,
        color: i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? '#ffe07d' : '#ff8c38',
        shape: i % 5 === 0 ? 'pxCross' : 'pxSquare',
        life: 1.0,
        decay: 0.023 + Math.random() * 0.022
      });
    }

    this.startLoop();
  }

  /** 架势破防 BREAK! 像素碎盾震撼爆裂 */
  breakBurst(selector) {
    if (!this.ctx) return;
    this.resize();
    const { x, y } = this.getCenterOfElement(selector);

    this.flashes.push({ color: '#ffb45c', alpha: 0.42, decay: 0.042 });
    this.rings.push({ x, y, radius: 18, maxRadius: 255, color: '#ffd86b', alpha: 1.0, lineWidth: 6 });
    this.rings.push({ x, y, radius: 32, maxRadius: 310, color: '#e0463a', alpha: 0.92, lineWidth: 4 });

    for (let i = 0; i < 54; i++) {
      const a = (Math.PI * 2 * i) / 54 + (Math.random() - 0.5) * 0.2;
      const spd = 5 + Math.random() * 10;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        gravity: 0.16,
        size: i % 3 === 0 ? 8 : 5,
        color: i % 2 === 0 ? '#ffe58f' : '#ff5f4d',
        shape: i % 2 === 0 ? 'pxCross' : 'pxSquare',
        life: 1.0,
        decay: 0.018 + Math.random() * 0.016
      });
    }

    this.startLoop();
  }

  /** 绘制像素风八角冲击环 */
  drawPixelOctagon(ctx, cx, cy, r) {
    const k = 0.4142 * r;
    ctx.beginPath();
    ctx.moveTo(Math.round(cx - k), Math.round(cy - r));
    ctx.lineTo(Math.round(cx + k), Math.round(cy - r));
    ctx.lineTo(Math.round(cx + r), Math.round(cy - k));
    ctx.lineTo(Math.round(cx + r), Math.round(cy + k));
    ctx.lineTo(Math.round(cx + k), Math.round(cy + r));
    ctx.lineTo(Math.round(cx - k), Math.round(cy + r));
    ctx.lineTo(Math.round(cx - r), Math.round(cy + k));
    ctx.lineTo(Math.round(cx - r), Math.round(cy - k));
    ctx.closePath();
    ctx.stroke();
  }

  /** 绘制 HD-2D 像素方块构成的阶梯剑气斩痕 */
  drawPixelSlash(ctx, s) {
    ctx.save();
    ctx.translate(Math.round(s.x), Math.round(s.y));
    ctx.rotate(s.angle);
    ctx.globalAlpha = s.life;

    const steps = 22;
    const halfLen = s.length * 0.52;
    const maxW = Math.max(3, Math.round((s.width || 8) * s.life));
    const cell = 4;

    ctx.shadowColor = s.glow;
    ctx.shadowBlur = 18;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const px = -halfLen + t * halfLen * 2;
      const arc = Math.sin(t * Math.PI);
      const py = Math.round((1 - arc) * -14 + arc * 12);
      const h = Math.max(cell, Math.round(maxW * arc * 1.35));
      const snapX = Math.round(px / cell) * cell;
      const snapY = Math.round(py / cell) * cell;

      ctx.fillStyle = s.color;
      ctx.fillRect(snapX, snapY - Math.round(h * 0.5), cell * 2, h);

      // 内芯白亮像素刃
      const coreH = Math.max(2, Math.round(h * 0.44));
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(snapX, snapY - Math.round(coreH * 0.5), cell * 2, coreH);
    }
    ctx.restore();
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

    // 2. 像素八角扩散光环（配现代 Bloom 辉光）
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.radius += (r.maxRadius - r.radius) * 0.2;
      r.alpha -= 0.044;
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
      this.drawPixelOctagon(ctx, r.x, r.y, r.radius);
      ctx.restore();
    }

    // 3. HD-2D 像素阶梯剑气斩痕
    for (let i = this.slashes.length - 1; i >= 0; i--) {
      const s = this.slashes[i];
      s.life -= s.decay || 0.07;
      if (s.life <= 0) {
        this.slashes.splice(i, 1);
        continue;
      }
      this.drawPixelSlash(ctx, s);
    }

    // 4. 硬边像素方块 / 十字星粒子 + Bloom
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.96;
      p.life -= p.decay;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      const snapX = Math.round(p.x / 2) * 2;
      const snapY = Math.round(p.y / 2) * 2;
      const sz = Math.max(2, Math.round(p.size * (0.4 + p.life * 0.6)));

      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;

      if (p.shape === 'pxCross') {
        const arm = Math.max(2, Math.round(sz * 0.4));
        ctx.fillRect(snapX - sz, snapY - Math.round(arm / 2), sz * 2, arm);
        ctx.fillRect(snapX - Math.round(arm / 2), snapY - sz, arm, sz * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(snapX - 1, snapY - 1, 2, 2);
      } else {
        ctx.fillRect(snapX - Math.round(sz / 2), snapY - Math.round(sz / 2), sz, sz);
      }
      ctx.restore();
    }
  }
}
