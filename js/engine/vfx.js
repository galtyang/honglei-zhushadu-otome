/**
 * 60fps Canvas 战斗五行粒子与剑气特效引擎
 * 按五行属性（木/火/土/金/水/无/治疗）实时渲染绚丽、丝滑、无闪烁的国风技能打击感
 */

export class BattleVfx {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.particles = [];
    this.slashes = [];
    this.rings = [];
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
      if (this.particles.length === 0 && this.slashes.length === 0 && this.rings.length === 0) {
        this.running = false;
        this.ctx.clearRect(0, 0, this.canvas.clientWidth, this.canvas.clientHeight);
        return;
      }
      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);
  }

  getCenterOfElement(selector) {
    const el = document.querySelector(selector);
    if (!el || !this.canvas) return { x: window.innerWidth * 0.72, y: window.innerHeight * 0.45 };
    const rect = el.getBoundingClientRect();
    const cRect = this.canvas.getBoundingClientRect();
    return {
      x: rect.left - cRect.left + rect.width * 0.5,
      y: rect.top - cRect.top + rect.height * 0.45
    };
  }

  /** 在指定目标上爆发五行或剑气特效 */
  burst(selector, element = 'fire', comboCount = 1) {
    if (!this.ctx) return;
    this.resize();
    const { x, y } = this.getCenterOfElement(selector);

    const palette = {
      wood:  ['#54a876', '#8fe3b1', '#d2f7df'],
      fire:  ['#e05644', '#ff8c42', '#ffe082'],
      earth: ['#d19b4a', '#f2c777', '#fff0c2'],
      metal: ['#e3cb73', '#fff2b2', '#ffffff'],
      water: ['#5596c9', '#8cd3ff', '#e0f6ff'],
      none:  ['#d8e8f5', '#ffffff', '#9cb4cc'],
      heal:  ['#58c98a', '#a8f5c7', '#ffeaa7']
    }[element] || ['#e05644', '#ffd37a', '#ffffff'];

    // 1. 扩散灵纹光环
    const ringCount = comboCount >= 2 ? 2 : 1;
    for (let r = 0; r < ringCount; r++) {
      this.rings.push({
        x, y,
        radius: 10 + r * 14,
        maxRadius: (comboCount >= 2 ? 120 : 82) + r * 36,
        color: palette[r % palette.length],
        alpha: 0.92,
        lineWidth: comboCount >= 2 ? 3.5 : 2.2
      });
    }

    // 2. 刀光 / 剑气 / 灵弧
    if (element === 'none' || element === 'fire' || element === 'metal' || element === 'earth') {
      const slashCount = comboCount >= 2 ? 2 : 1;
      for (let s = 0; s < slashCount; s++) {
        this.slashes.push({
          x, y,
          angle: (-0.65 + s * 1.1) + (Math.random() - 0.5) * 0.3,
          length: comboCount >= 2 ? 140 : 105,
          color: palette[1],
          glow: palette[0],
          life: 1.0
        });
      }
    }

    // 3. 粒子爆发（飘叶、火星、星芒、碎玉或甘露）
    const count = (comboCount >= 2 ? 34 : 22) + comboCount * 4;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = element === 'heal' ? (1.2 + Math.random() * 2.2) : (2.6 + Math.random() * 5.8);
      this.particles.push({
        x: x + (Math.random() - 0.5) * 26,
        y: y + (Math.random() - 0.5) * 26,
        vx: element === 'heal' ? (Math.random() - 0.5) * 1.8 : Math.cos(angle) * speed,
        vy: element === 'heal' ? -(1.5 + Math.random() * 3.2) : Math.sin(angle) * speed,
        size: 3 + Math.random() * (comboCount >= 2 ? 5.5 : 4),
        color: palette[i % palette.length],
        shape: element === 'wood' ? 'leaf' : element === 'water' || element === 'heal' ? 'star' : 'spark',
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.18,
        life: 1.0,
        decay: 0.024 + Math.random() * 0.02
      });
    }

    this.startLoop();
  }

  updateAndDraw() {
    const ctx = this.ctx;
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);

    // 绘制光环
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.radius += (r.maxRadius - r.radius) * 0.18;
      r.alpha -= 0.045;
      if (r.alpha <= 0.02) {
        this.rings.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = r.alpha;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = r.lineWidth;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 绘制剑气/斩痕
    for (let i = this.slashes.length - 1; i >= 0; i--) {
      const s = this.slashes[i];
      s.life -= 0.075;
      if (s.life <= 0) {
        this.slashes.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.globalAlpha = s.life;
      ctx.shadowColor = s.glow;
      ctx.shadowBlur = 16;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 5 * s.life;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-s.length * 0.6, -12);
      ctx.quadraticCurveTo(0, 14, s.length * 0.6, -8);
      ctx.stroke();
      ctx.restore();
    }

    // 绘制粒子
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.94;
      p.vy *= 0.94;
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
        ctx.lineTo(p.size * 0.35, -p.size * 0.35);
        ctx.lineTo(p.size, 0);
        ctx.lineTo(p.size * 0.35, p.size * 0.35);
        ctx.lineTo(0, p.size);
        ctx.lineTo(-p.size * 0.35, p.size * 0.35);
        ctx.lineTo(-p.size, 0);
        ctx.lineTo(-p.size * 0.35, -p.size * 0.35);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}
