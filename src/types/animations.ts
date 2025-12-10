export type PieceType = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
export type PieceColor = 'w' | 'b';
export type TrailType = 'dust' | 'sparkle' | 'glow' | 'none';

export interface MoveAnimationData {
  piece: PieceType;
  color: PieceColor;
  from: string;
  to: string;
  captured?: PieceType;
  isCheck: boolean;
  isCheckmate: boolean;
  promotion?: string;
}

export interface AnimationConfig {
  duration: number;
  easing: string | number[];
  trail: TrailType | false;
  arc?: boolean;
  arcHeight?: number;
}

export interface AnimationState {
  isAnimating: boolean;
  currentAnimation: MoveAnimationData | null;
  queue: MoveAnimationData[];
}

export interface PieceAnimationCallbacks {
  onAnimationComplete?: () => void;
  onAnimationStart?: () => void;
}
