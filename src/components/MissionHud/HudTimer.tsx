import styles from './HudTimer.module.scss';

interface HudTimerProps {
  timeRemaining: number;
  activePlayer: 'white' | 'black';
  isCompact?: boolean;
}

export default function HudTimer({ timeRemaining, activePlayer, isCompact }: HudTimerProps) {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  return (
    <div className={`${styles.hudTimer} ${isCompact ? styles.compact : ''}`}>
      <div className={styles.timeDisplay}>
        {minutes}:{seconds.toString().padStart(2, '0')}
      </div>
      {!isCompact && (
        <>
          <div className={styles.label}>Time Remaining</div>
          <div className={styles.player}>{activePlayer}</div>
        </>
      )}
    </div>
  );
}
