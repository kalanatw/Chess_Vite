import { ChessBoard } from '../../components';
import styles from './Play.module.scss';

const Play = () => {
  return (
    <div className={styles.play}>
      <div className={styles.container}>
        {/* Page Header */}
        
        {/* Chess Board Component */}
        <div className={styles.boardWrapper}>
          <ChessBoard />
        </div>

        {/* Instructions */}
        <div className={styles.instructions}>
          <h2>How to Play</h2>
          <ul>
            <li>
              <span className={styles.number}>1.</span>
              <span>Click and drag pieces to make your move</span>
            </li>
            <li>
              <span className={styles.number}>2.</span>
              <span>Only legal moves are allowed - illegal moves will be rejected</span>
            </li>
            <li>
              <span className={styles.number}>3.</span>
              <span>White moves first, then players alternate turns</span>
            </li>
            <li>
              <span className={styles.number}>4.</span>
              <span>The game tracks check, checkmate, and draw conditions automatically</span>
            </li>
            <li>
              <span className={styles.tip}>💡</span>
              <span>Click "Reset Game" to start a new game at any time</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Play;
