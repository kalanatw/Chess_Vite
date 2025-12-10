import React from 'react';
import styles from './LessonDrawer.module.scss';

interface LessonDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode; // LessonPanel component
}

const LessonDrawer: React.FC<LessonDrawerProps> = ({ isOpen, onClose, children }) => {
  // Close drawer when clicking overlay
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <>
      {/* Overlay (darkens background) */}
      {isOpen && (
        <div
          className={styles.overlay}
          onClick={handleOverlayClick}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}
        role="dialog"
        aria-label="Lesson information"
        aria-hidden={!isOpen}
      >
        {/* Close button */}
        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close lesson panel"
        >
          ×
        </button>

        {/* Drawer content */}
        <div className={styles.drawerContent}>
          {children}
        </div>
      </div>
    </>
  );
};

export default LessonDrawer;
