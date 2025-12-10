import styles from './HudMaterial.module.scss';
import type { CapturedPieces, MaterialScore } from '../../types/chess.types';

interface HudMaterialProps {
  capturedPieces: CapturedPieces;
  materialScore: MaterialScore;
  isCompact?: boolean;
}

export default function HudMaterial({ capturedPieces, materialScore, isCompact }: HudMaterialProps) {
  return (
    <div className={`${styles.hudMaterial} ${isCompact ? styles.compact : ''}`}>
      {!isCompact && <div className={styles.label}>Material</div>}

      <div className={styles.capturedPieces}>
        <div className={styles.side}>
          <span className={styles.sideLabel}>White ({materialScore.white})</span>
          <div className={styles.pieces}>
            {capturedPieces.white.length > 0 ? capturedPieces.white.join(' ') : '—'}
          </div>
        </div>

        <div className={styles.side}>
          <span className={styles.sideLabel}>Black ({materialScore.black})</span>
          <div className={styles.pieces}>
            {capturedPieces.black.length > 0 ? capturedPieces.black.join(' ') : '—'}
          </div>
        </div>
      </div>

      {!isCompact && materialScore.advantageSide !== 'equal' && (
        <div className={styles.advantage}>
          +{materialScore.advantage} {materialScore.advantageSide}
        </div>
      )}
    </div>
  );
}
