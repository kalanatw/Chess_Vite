import { useRef, useCallback } from 'react';
import type { ParticleCanvasRef } from '../components/Board/ParticleCanvas';
import type { ParticleEmitOptions } from '../types/particles';

export function useParticleSystem() {
  const canvasRef = useRef<ParticleCanvasRef>(null);

  const emitParticles = useCallback((
    x: number,
    y: number,
    options: Partial<ParticleEmitOptions>
  ) => {
    canvasRef.current?.emit(x, y, options);
  }, []);

  const clearParticles = useCallback(() => {
    canvasRef.current?.clear();
  }, []);

  return {
    canvasRef,
    emitParticles,
    clearParticles
  };
}
