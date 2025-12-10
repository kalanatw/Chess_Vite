import { useState, useCallback, useRef } from 'react';
import type { MoveAnimationData, AnimationState } from '../types/animations';

interface UseChessAnimationsOptions {
  onAnimationComplete?: () => void;
}

export function useChessAnimations(options: UseChessAnimationsOptions = {}) {
  const [animationState, setAnimationState] = useState<AnimationState>({
    isAnimating: false,
    currentAnimation: null,
    queue: []
  });

  const queueRef = useRef<MoveAnimationData[]>([]);
  const isProcessingRef = useRef(false);

  const processQueue = useCallback(async () => {
    if (queueRef.current.length === 0) {
      isProcessingRef.current = false;
      setAnimationState(prev => ({ ...prev, isAnimating: false }));
      return;
    }

    isProcessingRef.current = true;
    const moveData = queueRef.current.shift()!;

    setAnimationState({
      isAnimating: true,
      currentAnimation: moveData,
      queue: [...queueRef.current]
    });

    // Animation will be implemented in Phase 2
    // For now, just call complete after a short delay
    await new Promise(resolve => setTimeout(resolve, 500));

    options.onAnimationComplete?.();
    processQueue();
  }, [options]);

  const triggerPieceAnimation = useCallback((moveData: MoveAnimationData) => {
    queueRef.current.push(moveData);

    if (!isProcessingRef.current) {
      processQueue();
    }
  }, [processQueue]);

  const cancelAnimations = useCallback(() => {
    queueRef.current = [];
    isProcessingRef.current = false;
    setAnimationState({
      isAnimating: false,
      currentAnimation: null,
      queue: []
    });
  }, []);

  return {
    animationState,
    triggerPieceAnimation,
    cancelAnimations,
    isAnimating: animationState.isAnimating
  };
}
