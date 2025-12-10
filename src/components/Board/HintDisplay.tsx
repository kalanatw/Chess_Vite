import React, { useEffect } from 'react';
import type { MoveHint } from '../../types/chess.types';
import styles from './HintDisplay.module.scss';

interface HintDisplayProps {
  hint: MoveHint | null;
  onGetNextHint: () => void;
  onHideHint: () => void;
  hintsRemaining: boolean;
  annotation?: string; // Lesson annotation/story for current move
  autoShow?: boolean; // Auto-display hints in practice mode
  onShowAnswer?: () => void; // Show explicit hint immediately
  isPracticeMode?: boolean; // Whether in practice mode
}

const HintDisplay: React.FC<HintDisplayProps> = ({
  hint,
  onGetNextHint,
  onHideHint,
  hintsRemaining,
  annotation,
  autoShow = false,
  onShowAnswer,
  isPracticeMode = false,
}) => {
  // Auto-display subtle hint when position loads in practice mode
  useEffect(() => {
    if (autoShow && isPracticeMode && !hint && hintsRemaining) {
      // Auto-display subtle hint when position loads
      onGetNextHint();
    }
  }, [autoShow, isPracticeMode, hint, hintsRemaining, onGetNextHint]);

  // In practice mode with no hint yet, show annotation and "Get Hint" button
  if (!hint && isPracticeMode) {
    return (
      <div className={styles.hintDisplay}>
        {annotation && (
          <div className={styles.annotation}>
            <div className={styles.annotationHeader}>
              <span className={styles.annotationIcon}>📖</span>
              <h4>Lesson Story</h4>
            </div>
            <p className={styles.annotationText}>{annotation}</p>
            <div className={styles.annotationImportance}>
              <strong>Why this matters:</strong> This position teaches you important chess principles that you'll use in every game.
            </div>
          </div>
        )}
        <div className={styles.noHint}>
          <p>Need help finding the right move?</p>
          <div className={styles.hintButtons}>
            <button onClick={onGetNextHint} className="btn-accent" disabled={!hintsRemaining}>
              {hintsRemaining ? 'Get Hint' : 'No hints available'}
            </button>
            {onShowAnswer && hintsRemaining && (
              <button onClick={onShowAnswer} className="btn-secondary">
                Show Answer
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Old replay mode behavior
  if (!hint) {
    return (
      <div className={styles.hintDisplay}>
        <div className={styles.noHint}>
          <p>Need help with this move?</p>
          <button onClick={onGetNextHint} className="btn-accent" disabled={!hintsRemaining}>
            {hintsRemaining ? 'Get Hint' : 'No hints available'}
          </button>
        </div>
      </div>
    );
  }

  const getLevelColor = () => {
    switch (hint.level) {
      case 'subtle': return styles.levelSubtle;
      case 'moderate': return styles.levelModerate;
      case 'explicit': return styles.levelExplicit;
      default: return '';
    }
  };

  return (
    <div className={`${styles.hintDisplay} ${styles.active}`}>
      {annotation && isPracticeMode && (
        <div className={styles.annotation}>
          <div className={styles.annotationHeader}>
            <span className={styles.annotationIcon}>📖</span>
            <h4>Lesson Story</h4>
          </div>
          <p className={styles.annotationText}>{annotation}</p>
          <div className={styles.annotationImportance}>
            <strong>Why this matters:</strong> This position teaches you important chess principles that you'll use in every game.
          </div>
        </div>
      )}

      <div className={styles.hintHeader}>
        <span className={`${styles.levelBadge} ${getLevelColor()}`}>
          {hint.level.toUpperCase()} HINT
        </span>
        <button onClick={onHideHint} className={styles.closeButton}>
          ×
        </button>
      </div>

      <div className={styles.hintContent}>
        <p className={styles.hintText}>{hint.text}</p>

        {/* Show explanation at ALL levels if available */}
        {hint.explanation && (
          <div className={styles.explanation}>
            <strong>Why this matters:</strong> {hint.explanation}
          </div>
        )}

        {/* Show best move at moderate and explicit levels */}
        {hint.bestMove && (hint.level === 'moderate' || hint.level === 'explicit') && (
          <div className={styles.bestMove}>
            <strong>Recommended move:</strong> <code>{hint.bestMove}</code>
          </div>
        )}

        {/* Show alternatives only at explicit level */}
        {hint.alternatives && hint.alternatives.length > 0 && hint.level === 'explicit' && (
          <div className={styles.alternatives}>
            <strong>Also consider:</strong> {hint.alternatives.join(', ')}
          </div>
        )}

        {/* Always show highlight squares if available */}
        {hint.highlightSquares && hint.highlightSquares.length > 0 && (
          <div className={styles.highlightInfo}>
            <strong>Focus on these squares:</strong> {hint.highlightSquares.join(', ')}
          </div>
        )}
      </div>

      <div className={styles.hintActions}>
        {hint.level !== 'explicit' && hintsRemaining && (
          <button onClick={onGetNextHint} className="btn-secondary">
            Need more help?
          </button>
        )}
        {hint.level !== 'explicit' && onShowAnswer && hintsRemaining && isPracticeMode && (
          <button onClick={onShowAnswer} className="btn-secondary">
            Show Answer
          </button>
        )}
      </div>
    </div>
  );
};

export default HintDisplay;
