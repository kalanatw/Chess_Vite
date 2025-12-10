import styles from './FloatingHintButton.module.scss';

interface FloatingHintButtonProps {
  onClick: () => void;
  hintsAvailable: boolean;
  isPracticeMode: boolean;
}

export default function FloatingHintButton({
  onClick,
  hintsAvailable,
  isPracticeMode
}: FloatingHintButtonProps) {
  if (!isPracticeMode) return null;

  return (
    <button
      className={styles.floatingHintButton}
      onClick={onClick}
      disabled={!hintsAvailable}
      aria-label="Show Hint"
    >
      <span className={styles.icon}>💡</span>
      {hintsAvailable && <span className={styles.badge}>!</span>}
    </button>
  );
}
