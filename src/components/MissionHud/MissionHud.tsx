import type { ReactNode } from 'react';
import styles from './MissionHud.module.scss';

interface MissionHudProps {
  children: ReactNode;
  isOpen: boolean;
  isCompact: boolean;
  className?: string;
}

/**
 * MissionHud - Collapsible sidebar with game information
 *
 * Grid sections (when open):
 * - Timer: 12% height
 * - Material: 28% height
 * - Progress: 30% height
 * - Story: 30% height
 *
 * When compact: Only shows timer + mini progress indicator
 */
const MissionHud: React.FC<MissionHudProps> = ({
  children,
  isOpen,
  isCompact,
  className = '',
}) => {
  return (
    <aside
      id="mission-hud"
      role="complementary"
      aria-label="Game Information Panel"
      className={`${styles.missionHud} ${isOpen ? styles.open : ''} ${
        isCompact ? styles.compact : ''
      } ${className}`}
      data-open={isOpen}
      data-compact={isCompact}
    >
      <div className={styles.hudContent}>{children}</div>
    </aside>
  );
};

export default MissionHud;
