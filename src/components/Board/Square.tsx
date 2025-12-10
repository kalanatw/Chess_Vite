import type React from 'react';
import { getSquareColor } from '../../utils';
import Piece from './Piece';
import styles from './Square.module.scss';

interface SquareProps {
  square: string; // e.g., 'e4'
  piece: string | null; // e.g., 'wP', 'bK', or null
  customStyles?: React.CSSProperties;
  onMouseDown: (square: string, piece: string | null, e: React.MouseEvent) => void;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  isDragActive: boolean;
}

const Square: React.FC<SquareProps> = ({
  square,
  piece,
  customStyles,
  onMouseDown,
  onClick,
  onMouseEnter,
  onMouseLeave,
  isDragActive,
}) => {
  const isLightSquare = getSquareColor(square) === 'light';

  return (
    <div
      className={`${styles.square} ${isLightSquare ? styles.light : styles.dark}`}
      data-square={square}
      style={customStyles}
      onMouseDown={(e) => onMouseDown(square, piece, e)}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {piece && !isDragActive && <Piece piece={piece} />}
    </div>
  );
};

export default Square;
