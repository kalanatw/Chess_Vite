import styles from './HintModal.module.scss';
import type { MoveHint } from '../../types/chess.types';

interface HintModalProps {
  isOpen: boolean;
  hint: MoveHint | null;
  onClose: () => void;
  onGetNextHint?: () => void;
  onPlayHint?: () => void;
  hintsRemaining: boolean;
}

export default function HintModal({
  isOpen,
  hint,
  onClose,
  onGetNextHint,
  onPlayHint,
  hintsRemaining
}: HintModalProps) {
  if (!isOpen || !hint) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>💡 Hint</h2>
          <button className={styles.closeButton} onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className={styles.modalBody}>
          <div className={`${styles.hintLevel} ${styles[hint.level]}`}>
            {hint.level === 'subtle' && '🤔 Subtle'}
            {hint.level === 'moderate' && '💭 Moderate'}
            {hint.level === 'explicit' && '🎯 Explicit'}
          </div>

          <p className={styles.hintText}>{hint.text}</p>

          {hint.bestMove && hint.level === 'explicit' && (
            <div className={styles.bestMoveContainer}>
              <strong>Best Move:</strong> <span className={styles.bestMove}>{hint.bestMove}</span>
            </div>
          )}
        </div>

        <div className={styles.modalFooter}>
          {hint.bestMove && onPlayHint && (
            <button className="btn-accent" onClick={onPlayHint}>
              ▶ Play This Move
            </button>
          )}
          {hintsRemaining && onGetNextHint && (
            <button className="btn-primary" onClick={onGetNextHint}>
              Get More Specific Hint
            </button>
          )}
          <button className="btn-secondary" onClick={onClose}>
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
}
