import type { ReactNode } from 'react';
import styles from './AppGrid.module.scss';

interface AppGridProps {
  children: ReactNode;
  isBoardMaximized?: boolean;
}

export default function AppGrid({ children, isBoardMaximized = false }: AppGridProps) {
  return (
    <div className={`${styles.appGrid} ${isBoardMaximized ? styles.boardMaximized : ''}`}>
      {children}
    </div>
  );
}
