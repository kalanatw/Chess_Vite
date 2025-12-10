import { getPieceSymbol } from '../../utils';
import styles from './Piece.module.scss';

interface PieceProps {
  piece: string; // e.g., 'wK', 'bP'
  dragging?: boolean;
}

const Piece: React.FC<PieceProps> = ({ piece, dragging = false }) => {
  const symbol = getPieceSymbol(piece);
  const color = piece[0] === 'w' ? 'white' : 'black';

  return (
    <div
      className={`${styles.piece} ${styles[color]} ${dragging ? styles.dragging : ''}`}
      data-piece={piece}
    >
      {symbol}
    </div>
  );
};

export default Piece;
