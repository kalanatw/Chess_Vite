import type { CapturedPieces, MaterialScore } from '../../types';
import styles from './ScoreCard.module.scss';

interface ScoreCardProps {
  capturedPieces: CapturedPieces;
  materialScore: MaterialScore;
}

const ScoreCard = ({ capturedPieces, materialScore }: ScoreCardProps) => {
  const getPieceSymbol = (piece: string): string => {
    const symbols: Record<string, string> = {
      p: '♟',
      n: '♞',
      b: '♝',
      r: '♜',
      q: '♛',
      k: '♚',
    };
    return symbols[piece.toLowerCase()] || piece;
  };

  const getPieceValue = (piece: string): number => {
    const values: Record<string, number> = {
      p: 1,
      n: 3,
      b: 3,
      r: 5,
      q: 9,
      k: 0,
    };
    return values[piece.toLowerCase()] || 0;
  };

  const renderCapturedPieces = (pieces: string[]) => {
    const sortedPieces = [...pieces].sort((a, b) => {
      return getPieceValue(b) - getPieceValue(a);
    });

    return sortedPieces.map((piece, index) => (
      <span key={`${piece}-${index}`} className={styles.piece}>
        {getPieceSymbol(piece)}
      </span>
    ));
  };

  return (
    <div className={styles.scoreCard}>
      <h3 className={styles.title}>Material & Captures</h3>

      <div className={styles.scoreContainer}>
        {/* White Score */}
        <div className={styles.playerScore}>
          <div className={styles.playerHeader}>
            <span className={styles.playerIcon}>⚪</span>
            <span className={styles.playerName}>White</span>
            <span className={styles.materialValue}>
              {materialScore.white} pts
            </span>
          </div>
          <div className={styles.capturedPieces}>
            {capturedPieces.white.length > 0 ? (
              <>
                {renderCapturedPieces(capturedPieces.white)}
                <span className={styles.pieceCount}>
                  ({capturedPieces.white.length})
                </span>
              </>
            ) : (
              <span className={styles.noPieces}>No captures yet</span>
            )}
          </div>
        </div>

        {/* Material Advantage */}
        {materialScore.advantageSide !== 'equal' && (
          <div className={styles.advantage}>
            <div className={styles.advantageContent}>
              <span className={styles.advantageIcon}>
                {materialScore.advantageSide === 'white' ? '⚪' : '⚫'}
              </span>
              <span className={styles.advantageText}>
                +{materialScore.advantage}
              </span>
            </div>
          </div>
        )}

        {materialScore.advantageSide === 'equal' && (
          <div className={styles.advantage}>
            <div className={styles.advantageContent}>
              <span className={styles.advantageText}>Equal</span>
            </div>
          </div>
        )}

        {/* Black Score */}
        <div className={styles.playerScore}>
          <div className={styles.playerHeader}>
            <span className={styles.playerIcon}>⚫</span>
            <span className={styles.playerName}>Black</span>
            <span className={styles.materialValue}>
              {materialScore.black} pts
            </span>
          </div>
          <div className={styles.capturedPieces}>
            {capturedPieces.black.length > 0 ? (
              <>
                {renderCapturedPieces(capturedPieces.black)}
                <span className={styles.pieceCount}>
                  ({capturedPieces.black.length})
                </span>
              </>
            ) : (
              <span className={styles.noPieces}>No captures yet</span>
            )}
          </div>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className={styles.scoreBreakdown}>
        <div className={styles.breakdownItem}>
          <span className={styles.label}>Pawn = 1</span>
          <span className={styles.label}>Knight/Bishop = 3</span>
        </div>
        <div className={styles.breakdownItem}>
          <span className={styles.label}>Rook = 5</span>
          <span className={styles.label}>Queen = 9</span>
        </div>
      </div>
    </div>
  );
};

export default ScoreCard;
