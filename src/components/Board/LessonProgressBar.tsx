import type React from 'react';
import styles from './LessonProgressBar.module.scss';

interface LessonProgressBarProps {
  currentMove: number;        // Current move number (1-indexed)
  totalMoves: number;          // Total moves the player needs to make
  mistakes: number;            // Number of mistakes made
  hintsUsed: number;           // Number of hints used
  accuracy: number;            // Accuracy percentage (0-100)
}

const LessonProgressBar: React.FC<LessonProgressBarProps> = ({
  currentMove,
  totalMoves,
  mistakes,
  hintsUsed,
  accuracy,
}) => {
  const progressPercentage = totalMoves > 0 ? (currentMove / totalMoves) * 100 : 0;

  const getAccuracyColor = (): string => {
    if (accuracy >= 90) return styles.accuracyExcellent;
    if (accuracy >= 75) return styles.accuracyGood;
    if (accuracy >= 60) return styles.accuracyFair;
    return styles.accuracyPoor;
  };

  return (
    <div className={styles.progressContainer}>
      <div className={styles.progressHeader}>
        <h3 className={styles.title}>Lesson Progress</h3>
        <span className={styles.moveCounter}>
          Move {currentMove} of {totalMoves}
        </span>
      </div>

      <div className={styles.progressBarWrapper}>
        <div className={styles.progressBarBackground}>
          <div
            className={styles.progressBarFill}
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          >
            <div className={styles.progressBarGlow} />
          </div>
        </div>
        <span className={styles.progressPercentage}>
          {Math.round(progressPercentage)}%
        </span>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statItem}>
          <div className={styles.statIcon}>
            <svg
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
          </div>
          <div className={styles.statContent}>
            <span className={styles.statLabel}>Accuracy</span>
            <span className={`${styles.statValue} ${getAccuracyColor()}`}>
              {accuracy}%
            </span>
          </div>
        </div>

        <div className={styles.statItem}>
          <div className={`${styles.statIcon} ${styles.mistakesIcon}`}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className={styles.statContent}>
            <span className={styles.statLabel}>Mistakes</span>
            <span className={styles.statValue}>{mistakes}</span>
          </div>
        </div>

        <div className={styles.statItem}>
          <div className={`${styles.statIcon} ${styles.hintsIcon}`}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9.66347 17H14.3364M12 3V4M18.364 5.63604L17.6569 6.34315M21 12H20M4 12H3M6.34315 6.34315L5.63604 5.63604M8.46441 15.5356C6.51179 13.5829 6.51179 10.4171 8.46441 8.46447C10.417 6.51184 13.5829 6.51184 15.5355 8.46447C17.4881 10.4171 17.4881 13.5829 15.5355 15.5356L14.4999 16.5712C13.9999 17.0712 13.7499 17.3212 13.5894 17.6213C13.4289 17.9214 13.3674 18.2639 13.2444 18.9488L13.1556 19.4488C13.0616 19.9719 13.0145 20.2334 13.1245 20.3935C13.2345 20.5536 13.4651 20.5623 13.9264 20.5798L14.4136 20.5964C15.0685 20.6221 15.3959 20.635 15.6741 20.5003C15.9523 20.3655 16.1613 20.1065 16.5792 19.5886L17.5356 18.6321C19.4882 16.6795 19.4882 13.5137 17.5356 11.561C15.583 9.60843 12.4171 9.60843 10.4645 11.561C8.51187 13.5137 8.51187 16.6795 10.4645 18.6321L11.5 19.6678"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className={styles.statContent}>
            <span className={styles.statLabel}>Hints Used</span>
            <span className={styles.statValue}>{hintsUsed}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonProgressBar;
