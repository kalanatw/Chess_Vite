import React from 'react';
import styles from './HamburgerButton.module.scss';

interface HamburgerButtonProps {
  isOpen: boolean;
  onClick: () => void;
  label?: string;
}

const HamburgerButton: React.FC<HamburgerButtonProps> = ({
  isOpen,
  onClick,
  label = "Toggle lesson panel"
}) => {
  return (
    <button
      className={`${styles.hamburger} ${isOpen ? styles.hamburgerOpen : ''}`}
      onClick={onClick}
      aria-label={label}
      aria-expanded={isOpen}
    >
      <span className={styles.hamburgerBox}>
        <span className={styles.hamburgerInner}></span>
      </span>
      {label && <span className={styles.hamburgerLabel}>Lesson Info</span>}
    </button>
  );
};

export default HamburgerButton;
