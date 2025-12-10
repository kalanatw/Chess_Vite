import styles from './HudProgress.module.scss';

interface HudProgressProps {
  current: number;
  total: number;
  label?: string;
  isCompact?: boolean;
}

export default function HudProgress({ current, total, label = 'Progress', isCompact }: HudProgressProps) {
  const percentage = total > 0 ? (current / total) * 100 : 0;
  const strokeDashoffset = 283 - (283 * percentage / 100);

  return (
    <div className={`${styles.hudProgress} ${isCompact ? styles.compact : ''}`}>
      {!isCompact && <div className={styles.label}>{label}</div>}

      <div className={styles.progressRing}>
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" className={styles.bgCircle} />
          <circle
            cx="50"
            cy="50"
            r="45"
            className={styles.progressCircle}
            style={{ strokeDashoffset }}
          />
        </svg>
        <div className={styles.progressText}>
          {current}/{total}
        </div>
      </div>

      {!isCompact && (
        <div className={styles.percentage}>{Math.round(percentage)}%</div>
      )}
    </div>
  );
}
