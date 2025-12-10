import { useRef, useEffect, useImperativeHandle, forwardRef } from 'react';
import { ParticleEngine } from '../../utils/particleEngine';
import type { ParticleEmitOptions } from '../../types/particles';
import styles from './ParticleCanvas.module.scss';

export interface ParticleCanvasRef {
  emit: (x: number, y: number, options: Partial<ParticleEmitOptions>) => void;
  clear: () => void;
}

interface ParticleCanvasProps {
  boardSize?: number;
}

const ParticleCanvas = forwardRef<ParticleCanvasRef, ParticleCanvasProps>(
  ({ boardSize = 500 }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const engineRef = useRef<ParticleEngine>(new ParticleEngine(100));
    const frameIdRef = useRef<number | undefined>(undefined);

    useImperativeHandle(ref, () => ({
      emit: (x: number, y: number, options: Partial<ParticleEmitOptions>) => {
        engineRef.current.emit(x, y, options);
      },
      clear: () => {
        engineRef.current.clear();
      }
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Set canvas size
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = boardSize * dpr;
      canvas.height = boardSize * dpr;
      canvas.style.width = `${boardSize}px`;
      canvas.style.height = `${boardSize}px`;
      ctx.scale(dpr, dpr);

      const animate = () => {
        ctx.clearRect(0, 0, boardSize, boardSize);
        engineRef.current.update();
        engineRef.current.draw(ctx);
        frameIdRef.current = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        if (frameIdRef.current) {
          cancelAnimationFrame(frameIdRef.current);
        }
        engineRef.current.clear();
      };
    }, [boardSize]);

    return <canvas ref={canvasRef} className={styles.particleCanvas} />;
  }
);

ParticleCanvas.displayName = 'ParticleCanvas';

export default ParticleCanvas;
