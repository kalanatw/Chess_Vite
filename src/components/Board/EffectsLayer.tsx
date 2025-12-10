import React from 'react';
import styles from './EffectsLayer.module.scss';

interface EffectsLayerProps {
  children: React.ReactNode;
}

export default function EffectsLayer({ children }: EffectsLayerProps) {
  return (
    <div className={styles.effectsLayer}>
      {children}
    </div>
  );
}
