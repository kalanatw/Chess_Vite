export type ParticleType = 'dust' | 'sparkle' | 'glow' | 'impact';

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  type: ParticleType;
  rotation?: number;
  spin?: number;
}

export interface ParticleEmitOptions {
  count: number;
  colors: string | string[];
  size: number | [number, number];
  spread: number;
  velocity: number | [number, number];
  life: number;
  type: ParticleType;
}

export interface ParticleSystemConfig {
  maxParticles: number;
  isMobile: boolean;
}
