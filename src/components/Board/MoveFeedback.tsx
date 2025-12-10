import { useEffect } from 'react';
import type React from 'react';
import styles from './MoveFeedback.module.scss';

interface MoveFeedbackProps {
  isCorrect: boolean | null;   // null = no feedback, true = correct, false = incorrect
  message?: string;              // Optional custom message
  onDismiss: () => void;         // Callback when dismissed
  autoDismiss?: boolean;         // Auto-dismiss after delay (default: true)
  dismissDelay?: number;         // Delay in ms (default: 2000)
}

const MoveFeedback: React.FC<MoveFeedbackProps> = ({
  isCorrect,
  message,
  onDismiss,
  autoDismiss = true,
  dismissDelay = 2000,
}) => {
  // Auto-dismiss after delay
  useEffect(() => {
    if (isCorrect !== null && autoDismiss) {
      const timer = setTimeout(() => {
        onDismiss();
      }, dismissDelay);

      return () => clearTimeout(timer);
    }
  }, [isCorrect, autoDismiss, dismissDelay, onDismiss]);

  // Don't render if no feedback
  if (isCorrect === null) {
    return null;
  }

  const defaultMessage = isCorrect ? 'Great move!' : 'Not quite right. Try again!';
  const displayMessage = message || defaultMessage;

  return (
    <div className={`${styles.feedbackToast} ${isCorrect ? styles.correct : styles.incorrect}`}>
      <div className={styles.feedbackContent}>
        <div className={styles.iconWrapper}>
          {isCorrect ? (
            // Checkmark icon
            <svg
              className={styles.icon}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            // X icon
            <svg
              className={styles.icon}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 9L9 15M9 9L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>

        <div className={styles.messageWrapper}>
          <p className={styles.message}>{displayMessage}</p>
        </div>

        <button
          onClick={onDismiss}
          className={styles.closeButton}
          aria-label="Dismiss"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {autoDismiss && (
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ animationDuration: `${dismissDelay}ms` }}
          />
        </div>
      )}
    </div>
  );
};

export default MoveFeedback;
