import type { Particle, ParticleEmitOptions } from '../types/particles';
import { random } from './animationHelpers';

export class ParticleEngine {
  private particles: Particle[] = [];
  private maxParticles: number;

  constructor(maxParticles: number = 100) {
    this.maxParticles = maxParticles;
  }

  emit(x: number, y: number, options: Partial<ParticleEmitOptions>) {
    const defaults: ParticleEmitOptions = {
      count: 10,
      colors: '#ffffff',
      size: [2, 4],
      spread: 2,
      velocity: [1, 3],
      life: 1.0,
      type: 'dust'
    };

    const config = { ...defaults, ...options };
    const colors = Array.isArray(config.colors) ? config.colors : [config.colors];
    const sizeRange = Array.isArray(config.size) ? config.size : [config.size, config.size];
    const velocityRange = Array.isArray(config.velocity) ? config.velocity : [config.velocity, config.velocity];

    for (let i = 0; i < config.count; i++) {
      if (this.particles.length >= this.maxParticles) break;

      const angle = random(0, Math.PI * 2);
      const speed = random(velocityRange[0], velocityRange[1]);
      const color = colors[Math.floor(random(0, colors.length))];
      const size = random(sizeRange[0], sizeRange[1]);

      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: config.life,
        maxLife: config.life,
        size,
        color,
        type: config.type,
        rotation: random(0, Math.PI * 2),
        spin: random(-0.1, 0.1)
      });
    }
  }

  update(deltaTime: number = 1/60) {
    this.particles = this.particles.filter(p => {
      // Update position
      p.x += p.vx;
      p.y += p.vy;

      // Apply gravity for certain types
      if (p.type === 'dust' || p.type === 'impact') {
        p.vy += 0.1;
      }

      // Apply friction
      p.vx *= 0.98;
      p.vy *= 0.98;

      // Update rotation
      if (p.rotation !== undefined && p.spin !== undefined) {
        p.rotation += p.spin;
      }

      // Decay life
      p.life -= deltaTime;

      return p.life > 0;
    });
  }

  draw(ctx: CanvasRenderingContext2D) {
    this.particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.life / p.maxLife;

      switch (p.type) {
        case 'sparkle':
          this.drawSparkle(ctx, p);
          break;
        case 'dust':
          this.drawDust(ctx, p);
          break;
        case 'glow':
          this.drawGlow(ctx, p);
          break;
        case 'impact':
          this.drawImpact(ctx, p);
          break;
      }

      ctx.restore();
    });
  }

  private drawSparkle(ctx: CanvasRenderingContext2D, p: Particle) {
    ctx.fillStyle = p.color;
    ctx.translate(p.x, p.y);
    if (p.rotation) ctx.rotate(p.rotation);

    // Draw 4-pointed star
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 2);
    }
  }

  private drawDust(ctx: CanvasRenderingContext2D, p: Particle) {
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }

  private drawGlow(ctx: CanvasRenderingContext2D, p: Particle) {
    const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
    gradient.addColorStop(0, p.color);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  private drawImpact(ctx: CanvasRenderingContext2D, p: Particle) {
    ctx.strokeStyle = p.color;
    ctx.lineWidth = p.size / 2;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * (1 - p.life / p.maxLife) * 3, 0, Math.PI * 2);
    ctx.stroke();
  }

  clear() {
    this.particles = [];
  }

  getParticleCount(): number {
    return this.particles.length;
  }
}
