import { motion } from 'framer-motion';
import type { MoveAnimationData } from '../../types/animations';
import { squareToPixelCoordinates, generateArcPath } from '../../utils/animationHelpers';
import { getAnimationConfig } from '../../utils/pieceAnimationConfigs';
import { getPieceSymbol } from '../../utils/chessHelpers';
import styles from './AnimatedPieceLayer.module.scss';

interface AnimatedPieceLayerProps {
  animationData: MoveAnimationData | null;
  boardSize: number;
  orientation: 'white' | 'black';
  onAnimationComplete?: () => void;
}

export default function AnimatedPieceLayer({
  animationData,
  boardSize,
  orientation,
  onAnimationComplete
}: AnimatedPieceLayerProps) {
  if (!animationData) return null;

  const config = getAnimationConfig(animationData.piece, !!animationData.captured);

  // Calculate coordinates
  const fromCoords = squareToPixelCoordinates(animationData.from, boardSize, orientation);
  const toCoords = squareToPixelCoordinates(animationData.to, boardSize, orientation);

  // Generate arc path for knights
  const arcPath = config.arc && config.arcHeight
    ? generateArcPath(fromCoords, toCoords, config.arcHeight)
    : null;

  // Get piece symbol
  const pieceSymbol = getPieceSymbol(animationData.color + animationData.piece);

  // Calculate piece size based on board size
  const pieceSize = boardSize / 8;

  return (
    <motion.div
      className={styles.animatedPiece}
      style={{
        position: 'absolute',
        fontSize: `${pieceSize * 0.7}px`,
        width: `${pieceSize}px`,
        height: `${pieceSize}px`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 1,
        userSelect: 'none',
        zIndex: 30
      }}
      initial={{
        x: fromCoords.x - pieceSize / 2,
        y: fromCoords.y - pieceSize / 2,
        scale: 1,
        opacity: 1
      }}
      animate={{
        x: arcPath ? arcPath.map(p => p.x - pieceSize / 2) : toCoords.x - pieceSize / 2,
        y: arcPath ? arcPath.map(p => p.y - pieceSize / 2) : toCoords.y - pieceSize / 2,
        scale: animationData.captured ? [1, 1.2, 1] : [1, 1.05, 1],
        opacity: 1
      }}
      transition={{
        duration: config.duration / 1000,
        ease: config.easing as any,
        times: arcPath ? undefined : [0, 0.5, 1],
        scale: {
          times: [0, 0.5, 1]
        }
      }}
      onAnimationComplete={() => {
        onAnimationComplete?.();
      }}
    >
      {pieceSymbol}
    </motion.div>
  );
}
