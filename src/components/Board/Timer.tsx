import type { TimerState } from '../../types';
import styles from './Timer.module.scss';

interface TimerProps {
  timer: TimerState;
  onStart: () => void;
  onPause: () => void;
}

const Timer = ({ timer, onStart, onPause }: TimerProps) => {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isWhiteActive = timer.activePlayer === 'white';
  const isBlackActive = timer.activePlayer === 'black';

  const getTimeStatus = (_player: 'white' | 'black', time: number) => {
    if (time === 0) return 'timeout';
    if (time <= 30) return 'critical';
    if (time <= 60) return 'warning';
    return 'normal';
  };

  return (
    <div className={styles.timerContainer}>
      <div className={styles.timerHeader}>
        <h3>Game Timer</h3>
        <button
          onClick={timer.isRunning ? onPause : onStart}
          className={timer.isRunning ? styles.pauseButton : styles.startButton}
        >
          {timer.isRunning ? '⏸ Pause' : '▶ Start'}
        </button>
      </div>

      <div className={styles.timers}>
        {/* Black Timer (top) */}
        <div
          className={`${styles.timerBox} ${styles.blackTimer} ${
            isBlackActive && timer.isRunning ? styles.active : ''
          } ${styles[getTimeStatus('black', timer.black)]}`}
        >
          <div className={styles.playerInfo}>
            <span className={styles.playerIcon}>⚫</span>
            <span className={styles.playerName}>Black</span>
          </div>
          <div className={styles.time}>{formatTime(timer.black)}</div>
          {timer.black === 0 && (
            <div className={styles.timeoutBadge}>TIME OUT!</div>
          )}
        </div>

        {/* White Timer (bottom) */}
        <div
          className={`${styles.timerBox} ${styles.whiteTimer} ${
            isWhiteActive && timer.isRunning ? styles.active : ''
          } ${styles[getTimeStatus('white', timer.white)]}`}
        >
          <div className={styles.playerInfo}>
            <span className={styles.playerIcon}>⚪</span>
            <span className={styles.playerName}>White</span>
          </div>
          <div className={styles.time}>{formatTime(timer.white)}</div>
          {timer.white === 0 && (
            <div className={styles.timeoutBadge}>TIME OUT!</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Timer;
