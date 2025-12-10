import type React from 'react';
import styles from './ColorSelectionModal.module.scss';

interface ColorSelectionModalProps {
  onSelectColor: (color: 'w' | 'b') => void;
  lessonTitle: string;
}

const ColorSelectionModal: React.FC<ColorSelectionModalProps> = ({ onSelectColor, lessonTitle }) => {
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <h2>Choose Your Color</h2>
          <p className={styles.lessonTitle}>{lessonTitle}</p>
        </div>

        <div className={styles.modalBody}>
          <p className={styles.instruction}>
            Select which side you would like to play in this lesson:
          </p>

          <div className={styles.colorOptions}>
            <button
              onClick={() => onSelectColor('w')}
              className={`${styles.colorButton} ${styles.whiteButton}`}
            >
              <div className={styles.pieceIcon}>
                <svg viewBox="0 0 45 45" className={styles.whitePiece}>
                  <g fill="none" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M 22.5,11.63 L 22.5,6" strokeLinejoin="miter"/>
                    <path d="M 20,8 L 25,8" strokeLinejoin="miter"/>
                    <path d="M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25" fill="#fff" strokeLinecap="butt" strokeLinejoin="miter"/>
                    <path d="M 12.5,37 C 18,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 12.5,30 12.5,30 L 12.5,37 z " fill="#fff" stroke="#000"/>
                    <path d="M 12.5,30 C 18,27 27,27 32.5,30" fill="none"/>
                    <path d="M 12.5,33.5 C 18,30.5 27,30.5 32.5,33.5" fill="none"/>
                    <path d="M 12.5,37 C 18,34 27,34 32.5,37" fill="none"/>
                  </g>
                </svg>
              </div>
              <span className={styles.colorLabel}>Play as White</span>
              <span className={styles.colorDescription}>You move first</span>
            </button>

            <button
              onClick={() => onSelectColor('b')}
              className={`${styles.colorButton} ${styles.blackButton}`}
            >
              <div className={styles.pieceIcon}>
                <svg viewBox="0 0 45 45" className={styles.blackPiece}>
                  <g fill="none" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M 22.5,11.63 L 22.5,6" strokeLinejoin="miter"/>
                    <path d="M 20,8 L 25,8" strokeLinejoin="miter"/>
                    <path d="M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25" fill="#000" strokeLinecap="butt" strokeLinejoin="miter"/>
                    <path d="M 12.5,37 C 18,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 12.5,30 12.5,30 L 12.5,37 z " fill="#000" stroke="#000"/>
                    <path d="M 12.5,30 C 18,27 27,27 32.5,30" stroke="#ececec"/>
                    <path d="M 12.5,33.5 C 18,30.5 27,30.5 32.5,33.5" stroke="#ececec"/>
                    <path d="M 12.5,37 C 18,34 27,34 32.5,37" stroke="#ececec"/>
                  </g>
                </svg>
              </div>
              <span className={styles.colorLabel}>Play as Black</span>
              <span className={styles.colorDescription}>Opponent moves first</span>
            </button>
          </div>
        </div>

        <div className={styles.modalFooter}>
          <p className={styles.note}>
            Choose wisely! You'll practice making moves for your selected color throughout this lesson.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ColorSelectionModal;
