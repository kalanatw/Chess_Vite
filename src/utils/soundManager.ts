import { Howl } from 'howler';

export type SoundType = 'move' | 'capture' | 'check' | 'checkmate' | 'illegal' | 'select';

interface SoundOptions {
  delay?: number;
  volume?: number;
  interrupt?: boolean;
}

class SoundManager {
  private static instance: SoundManager;
  private howl: Howl | null = null;
  private enabled: boolean = true;
  private volume: number = 0.5;
  private isInitialized: boolean = false;

  private constructor() {
    // Lazy initialization on first play
  }

  static getInstance(): SoundManager {
    if (!SoundManager.instance) {
      SoundManager.instance = new SoundManager();
    }
    return SoundManager.instance;
  }

  private initialize() {
    if (this.isInitialized) return;

    this.howl = new Howl({
      src: ['/sounds/chess-sounds.webm', '/sounds/chess-sounds.mp3'],
      sprite: {
        move: [0, 300],
        capture: [500, 400],
        check: [1000, 600],
        checkmate: [2000, 1200],
        illegal: [3500, 200],
        select: [4000, 150]
      },
      volume: this.volume,
      preload: true,
      html5: false,
    });

    this.isInitialized = true;
  }

  play(sound: SoundType, options: SoundOptions = {}) {
    if (!this.enabled) return;

    // Initialize on first play
    if (!this.isInitialized) {
      this.initialize();
    }

    if (!this.howl) return;

    const playSound = () => {
      if (options.interrupt) {
        this.howl?.stop(); // Howler doesn't support stopping individual sprites
      }

      const soundId = this.howl?.play(sound);

      if (soundId && options.volume !== undefined) {
        this.howl?.volume(options.volume, soundId);
      }
    };

    if (options.delay) {
      setTimeout(playSound, options.delay);
    } else {
      playSound();
    }
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.howl) {
      this.howl.volume(this.volume);
    }
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (!enabled && this.howl) {
      this.howl.stop();
    }
  }

  unlock() {
    if (!this.isInitialized) {
      this.initialize();
    }
  }

  stop(sound?: SoundType) {
    if (this.howl) {
      if (sound) {
        // Stop specific sound by ID isn't directly supported, stop all
        this.howl.stop();
      } else {
        this.howl.stop();
      }
    }
  }
}

export const soundManager = SoundManager.getInstance();
export default soundManager;
