import styles from './FloatingPlayButton.module.scss';

interface FloatingPlayButtonProps {
  onClick: () => void;
  disabled: boolean;
  isPlaying: boolean;
}

export default function FloatingPlayButton({
  onClick,
  disabled,
  isPlaying
}: FloatingPlayButtonProps) {
  return (
    <button
      className={`${styles.floatingPlayButton} ${isPlaying ? styles.playing : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label="Play Next Move"
    >
      <span className={styles.icon}>{isPlaying ? '⏸' : '▶'}</span>
    </button>
  );
}
