import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { fenToPosition, generateSquares } from '../../utils';
import Square from './Square';
import Piece from './Piece';
import EffectsLayer from './EffectsLayer';
import ParticleCanvas from './ParticleCanvas';
import MagicEffectsOverlay from './MagicEffectsOverlay';
import AnimatedPieceLayer from './AnimatedPieceLayer';
import type { MoveAnimationData } from '../../types/animations';
import styles from './CustomChessBoard.module.scss';

interface CustomChessBoardProps {
  position: string; // FEN string
  onSquareClick: (square: string) => void;
  onPieceDragStart?: (source: string, piece: string) => boolean | void;
  onPieceDrop?: (source: string, target: string, piece: string) => 'snapback' | 'trash' | void;
  customSquareStyles?: Record<string, React.CSSProperties>;
  orientation?: 'white' | 'black';
  draggable?: boolean;
  onMouseoverSquare?: (square: string, piece: string | null) => void;
  onMouseoutSquare?: (square: string, piece: string | null) => void;
  showNotation?: boolean;
  animationData?: MoveAnimationData | null;
  onAnimationComplete?: () => void;
}

interface DragState {
  piece: string | null;
  source: string | null;
  mouseX: number;
  mouseY: number;
}

const CustomChessBoard: React.FC<CustomChessBoardProps> = ({
  position,
  onSquareClick,
  onPieceDragStart,
  onPieceDrop,
  customSquareStyles = {},
  orientation = 'white',
  draggable = true,
  onMouseoverSquare,
  onMouseoutSquare,
  showNotation = true,
  animationData,
  onAnimationComplete,
}) => {
  const [dragState, setDragState] = useState<DragState>({
    piece: null,
    source: null,
    mouseX: 0,
    mouseY: 0,
  });

  const dragStartedRef = useRef(false);

  // Parse FEN to board position
  const boardPosition = useMemo(() => fenToPosition(position), [position]);

  // Generate 8x8 squares array
  const squares = useMemo(() => generateSquares(orientation), [orientation]);

  // Handle mouse down (start drag)
  const handleMouseDown = useCallback(
    (square: string, piece: string | null, e: React.MouseEvent) => {
      if (!piece || !draggable) return;

      // Prevent default to avoid text selection
      e.preventDefault();

      // Check if drag should be prevented via callback
      const shouldPrevent = onPieceDragStart?.(square, piece);
      if (shouldPrevent === false) return;

      // Start drag
      dragStartedRef.current = true;
      setDragState({
        piece,
        source: square,
        mouseX: e.clientX,
        mouseY: e.clientY,
      });
    },
    [draggable, onPieceDragStart]
  );

  // Handle mouse move (during drag)
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!dragStartedRef.current || !dragState.piece) return;

      setDragState((prev) => ({
        ...prev,
        mouseX: e.clientX,
        mouseY: e.clientY,
      }));
    },
    [dragState.piece]
  );

  // Handle mouse up (drop)
  const handleMouseUp = useCallback(
    (e: MouseEvent) => {
      if (!dragStartedRef.current || !dragState.piece || !dragState.source) {
        dragStartedRef.current = false;
        setDragState({ piece: null, source: null, mouseX: 0, mouseY: 0 });
        return;
      }

      // Get drop target square
      const element = document.elementFromPoint(e.clientX, e.clientY);
      const targetSquare = element?.closest('[data-square]')?.getAttribute('data-square');

      if (targetSquare && onPieceDrop) {
        const dropResult = onPieceDrop(dragState.source, targetSquare, dragState.piece);

        // Handle snapback (invalid move)
        if (dropResult === 'snapback') {
          // Could add animation here
        }
        // Handle trash (remove piece)
        else if (dropResult === 'trash') {
          // Piece removal handled by parent
        }
      }

      // Clean up
      dragStartedRef.current = false;
      setDragState({ piece: null, source: null, mouseX: 0, mouseY: 0 });
    },
    [dragState, onPieceDrop]
  );

  // Handle mouse enter (hover)
  const handleMouseEnter = useCallback(
    (square: string) => {
      if (onMouseoverSquare) {
        const piece = boardPosition[square] || null;
        onMouseoverSquare(square, piece);
      }
    },
    [boardPosition, onMouseoverSquare]
  );

  // Handle mouse leave
  const handleMouseLeave = useCallback(
    (square: string) => {
      if (onMouseoutSquare) {
        const piece = boardPosition[square] || null;
        onMouseoutSquare(square, piece);
      }
    },
    [boardPosition, onMouseoutSquare]
  );

  // Attach global mouse listeners for drag
  useEffect(() => {
    if (dragStartedRef.current) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [handleMouseMove, handleMouseUp]);

  return (
    <div className={styles.customChessBoard}>
      {/* Board grid - ONLY 64 squares, no notation inside */}
      <div className={styles.boardGrid}>
        {squares.map((square) => {
          // Hide piece if it's being dragged OR being animated
          const isAnimating = animationData?.from === square;
          const shouldHidePiece = square === dragState.source || isAnimating;

          return (
            <Square
              key={square}
              square={square}
              piece={shouldHidePiece ? null : boardPosition[square] || null}
              customStyles={customSquareStyles[square]}
              onMouseDown={handleMouseDown}
              onClick={() => onSquareClick(square)}
              onMouseEnter={() => handleMouseEnter(square)}
              onMouseLeave={() => handleMouseLeave(square)}
              isDragActive={!!dragState.piece && square === dragState.source}
            />
          );
        })}
      </div>

      {/* Board notation - OUTSIDE the grid, absolutely positioned */}
      {showNotation && (
        <div className={styles.boardNotation}>
          {/* File labels (a-h) - Bottom edge */}
          <div className={styles.fileLabels}>
            {['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((file, index) => (
              <div
                key={`file-${file}`}
                className={styles.fileLabel}
                style={{ left: `${(index + 0.5) * 12.5}%` }}
              >
                {orientation === 'white' ? file : String.fromCharCode(104 - index)}
              </div>
            ))}
          </div>

          {/* Rank labels (1-8) - Left edge */}
          <div className={styles.rankLabels}>
            {['8', '7', '6', '5', '4', '3', '2', '1'].map((rank, index) => (
              <div
                key={`rank-${rank}`}
                className={styles.rankLabel}
                style={{ top: `${(index + 0.5) * 12.5}%` }}
              >
                {orientation === 'white' ? rank : String.fromCharCode(57 - index)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Effects Layer - Wizard Chess FX */}
      <EffectsLayer>
        <ParticleCanvas boardSize={500} />
        <MagicEffectsOverlay selectedSquare={null} boardSize={500} />
        <AnimatedPieceLayer
          animationData={animationData || null}
          boardSize={500}
          orientation={orientation}
          onAnimationComplete={onAnimationComplete}
        />
      </EffectsLayer>

      {/* Dragged piece overlay */}
      {dragState.piece && (
        <div
          className={styles.draggedPiece}
          style={{
            left: dragState.mouseX - 32, // Center on cursor
            top: dragState.mouseY - 32,
          }}
        >
          <Piece piece={dragState.piece} dragging={true} />
        </div>
      )}
    </div>
  );
};

export default CustomChessBoard;
