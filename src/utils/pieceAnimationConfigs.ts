import type { PieceType, AnimationConfig } from '../types/animations';

export const PIECE_ANIMATIONS: Record<PieceType, AnimationConfig> = {
  // Pawn: Simple slide, quick on captures
  p: {
    duration: 300,
    easing: [0.4, 0, 0.6, 1],
    trail: false,
    arc: false
  },

  // Knight: Arc trajectory with leap
  n: {
    duration: 600,
    easing: [0.45, 0.05, 0.55, 0.95],
    trail: 'dust',
    arc: true,
    arcHeight: 60 // pixels
  },

  // Bishop: Diagonal glide with purple glow
  b: {
    duration: 400,
    easing: [0.42, 0, 0.58, 1],
    trail: 'glow',
    arc: false
  },

  // Rook: Linear slide with dust trail
  r: {
    duration: 450,
    easing: [0.33, 1, 0.68, 1],
    trail: 'dust',
    arc: false
  },

  // Queen: Regal movement with sparkle trail
  q: {
    duration: 500,
    easing: [0.4, 0, 0.2, 1],
    trail: 'sparkle',
    arc: false
  },

  // King: Deliberate, dignified movement
  k: {
    duration: 500,
    easing: [0.25, 0.46, 0.45, 0.94],
    trail: 'glow',
    arc: false
  }
};

export function getAnimationConfig(piece: PieceType, isCapture: boolean = false): AnimationConfig {
  const config = { ...PIECE_ANIMATIONS[piece] };

  // Pawn captures get lunge animation (longer duration)
  if (piece === 'p' && isCapture) {
    config.duration = 400;
    config.easing = [0.68, -0.55, 0.265, 1.55]; // Anticipation + overshoot
  }

  return config;
}
