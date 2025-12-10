import { useEffect, useCallback } from 'react';
import { soundManager } from '../utils/soundManager';

interface UseSoundEffectsOptions {
  enabled?: boolean;
  volume?: number;
}

export function useSoundEffects(options: UseSoundEffectsOptions = {}) {
  const { enabled = true, volume = 0.5 } = options;

  useEffect(() => {
    soundManager.setEnabled(enabled);
  }, [enabled]);

  useEffect(() => {
    soundManager.setVolume(volume);
  }, [volume]);

  // Unlock audio on mount (mobile requirement)
  useEffect(() => {
    const unlockAudio = () => {
      soundManager.unlock();
      document.removeEventListener('click', unlockAudio);
      document.removeEventListener('touchstart', unlockAudio);
    };

    document.addEventListener('click', unlockAudio);
    document.addEventListener('touchstart', unlockAudio);

    return () => {
      document.removeEventListener('click', unlockAudio);
      document.removeEventListener('touchstart', unlockAudio);
    };
  }, []);

  const playMoveSound = useCallback((captured: boolean, check: boolean) => {
    if (check) {
      soundManager.play('check', { delay: 200 });
    } else if (captured) {
      soundManager.play('capture');
    } else {
      soundManager.play('move');
    }
  }, []);

  const playCheckmateSound = useCallback(() => {
    soundManager.play('checkmate');
  }, []);

  const playIllegalSound = useCallback(() => {
    soundManager.play('illegal', { volume: 0.3 });
  }, []);

  const playSelectSound = useCallback(() => {
    soundManager.play('select', { volume: 0.2 });
  }, []);

  return {
    playMoveSound,
    playCheckmateSound,
    playIllegalSound,
    playSelectSound
  };
}
