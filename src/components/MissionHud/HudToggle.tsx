import styles from './HudToggle.module.scss';

interface HudToggleProps {
  isOpen: boolean;
  onClick: () => void;
}

export default function HudToggle({ isOpen, onClick }: HudToggleProps) {
  return (
    <button
      className={styles.hudToggle}
      onClick={onClick}
      aria-label={isOpen ? 'Close Mission HUD' : 'Open Mission HUD'}
      aria-expanded={isOpen}
      aria-controls="mission-hud"
    >
      {isOpen ? '◀' : '▶'}
    </button>
  );
}
