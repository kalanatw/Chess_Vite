import type React from 'react';
import type { SeparatedMoves } from '../../types/chess.types';
import styles from './MoveReplayControls.module.scss';

interface MoveReplayControlsProps {
  separatedMoves: SeparatedMoves;
  currentMoveIndex: number;
  totalMoves: number;
  isPlaying: boolean;
  playbackSpeed: number;
  onGoToStart: () => void;
  onGoToPrevious: () => void;
  onPlay: () => void;
  onPause: () => void;
  onGoToNext: () => void;
  onGoToEnd: () => void;
  onSpeedChange: (speed: number) => void;
  onExitReplay: () => void;
}

const MoveReplayControls: React.FC<MoveReplayControlsProps> = ({
  currentMoveIndex,
  totalMoves,
  isPlaying,
  playbackSpeed,
  onGoToStart,
  onGoToPrevious,
  onPlay,
  onPause,
  onGoToNext,
  onGoToEnd,
  onSpeedChange,
  onExitReplay,
}) => {
  const getCurrentMoveDisplay = () => {
    if (currentMoveIndex === -1) return 'Start';
    return `Move ${currentMoveIndex + 1} / ${totalMoves}`;
  };

  return (
    <div className={styles.replayControls}>
      <div className={styles.header}>
        <h3>Move Replay</h3>
        <button onClick={onExitReplay} className={`btn-secondary ${styles.exitButton}`}>
          Exit Replay
        </button>
      </div>

      <div className={styles.position}>
        <span className={styles.positionText}>{getCurrentMoveDisplay()}</span>
      </div>

      <div className={styles.controls}>
        <button
          onClick={onGoToStart}
          disabled={currentMoveIndex === -1}
          className={`btn-secondary ${styles.controlButton}`}
          title="Go to start"
        >
          ⏮
        </button>

        <button
          onClick={onGoToPrevious}
          disabled={currentMoveIndex === -1}
          className={`btn-secondary ${styles.controlButton}`}
          title="Previous move"
        >
          ⏪
        </button>

        {isPlaying ? (
          <button
            onClick={onPause}
            className={`btn-primary ${styles.controlButton} ${styles.playPause}`}
            title="Pause"
          >
            ⏸
          </button>
        ) : (
          <button
            onClick={onPlay}
            disabled={currentMoveIndex >= totalMoves - 1}
            className={`btn-primary ${styles.controlButton} ${styles.playPause}`}
            title="Play"
          >
            ▶
          </button>
        )}

        <button
          onClick={onGoToNext}
          disabled={currentMoveIndex >= totalMoves - 1}
          className={`btn-secondary ${styles.controlButton}`}
          title="Next move"
        >
          ⏩
        </button>

        <button
          onClick={onGoToEnd}
          disabled={currentMoveIndex >= totalMoves - 1}
          className={`btn-secondary ${styles.controlButton}`}
          title="Go to end"
        >
          ⏭
        </button>
      </div>

      <div className={styles.speedControl}>
        <label htmlFor="playback-speed">Speed:</label>
        <select
          id="playback-speed"
          value={playbackSpeed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          className={styles.speedSelect}
        >
          <option value={2000}>0.5x (Slow)</option>
          <option value={1000}>1x (Normal)</option>
          <option value={500}>2x (Fast)</option>
          <option value={250}>4x (Very Fast)</option>
        </select>
      </div>
    </div>
  );
};

export default MoveReplayControls;
