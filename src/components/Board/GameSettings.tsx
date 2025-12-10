import { useState } from 'react';
import styles from './GameSettings.module.scss';

interface GameSettingsProps {
  onApplySettings: (timeInSeconds: number) => void;
  currentTime: number;
}

const GameSettings = ({ onApplySettings, currentTime }: GameSettingsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState(currentTime);
  const [customMinutes, setCustomMinutes] = useState(Math.floor(currentTime / 60));

  const timePresets = [
    { label: '1 min', value: 60, description: 'Bullet' },
    { label: '3 min', value: 180, description: 'Blitz' },
    { label: '5 min', value: 300, description: 'Blitz' },
    { label: '10 min', value: 600, description: 'Rapid' },
    { label: '15 min', value: 900, description: 'Rapid' },
    { label: '30 min', value: 1800, description: 'Classical' },
  ];

  const handlePresetClick = (value: number) => {
    setSelectedTime(value);
    setCustomMinutes(Math.floor(value / 60));
  };

  const handleCustomChange = (minutes: number) => {
    const clamped = Math.max(1, Math.min(180, minutes)); // Between 1 and 180 minutes
    setCustomMinutes(clamped);
    setSelectedTime(clamped * 60);
  };

  const handleApply = () => {
    onApplySettings(selectedTime);
    setIsOpen(false);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    if (mins < 60) return `${mins} min`;
    const hours = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    return remainingMins > 0 ? `${hours}h ${remainingMins}m` : `${hours}h`;
  };

  return (
    <div className={styles.gameSettings}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={styles.settingsButton}
        aria-label="Game settings"
      >
        ⚙️ Settings
      </button>

      {isOpen && (
        <div className={styles.modal}>
          <div className={styles.modalOverlay} onClick={() => setIsOpen(false)} />
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h2>Game Settings</h2>
              <button
                onClick={() => setIsOpen(false)}
                className={styles.closeButton}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className={styles.modalBody}>
              {/* Timer Presets */}
              <section className={styles.section}>
                <h3>Time Control Presets</h3>
                <div className={styles.presetGrid}>
                  {timePresets.map((preset) => (
                    <button
                      key={preset.value}
                      onClick={() => handlePresetClick(preset.value)}
                      className={`${styles.presetButton} ${
                        selectedTime === preset.value ? styles.selected : ''
                      }`}
                    >
                      <span className={styles.presetLabel}>{preset.label}</span>
                      <span className={styles.presetDescription}>
                        {preset.description}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Custom Time */}
              <section className={styles.section}>
                <h3>Custom Time</h3>
                <div className={styles.customInput}>
                  <label htmlFor="custom-minutes">Minutes per player:</label>
                  <input
                    id="custom-minutes"
                    type="number"
                    min="1"
                    max="180"
                    value={customMinutes}
                    onChange={(e) => handleCustomChange(parseInt(e.target.value) || 1)}
                    className={styles.numberInput}
                  />
                </div>
              </section>

              {/* Preview */}
              <section className={styles.section}>
                <div className={styles.preview}>
                  <span className={styles.previewLabel}>Selected time:</span>
                  <span className={styles.previewValue}>{formatTime(selectedTime)}</span>
                </div>
              </section>
            </div>

            <div className={styles.modalFooter}>
              <button
                onClick={() => setIsOpen(false)}
                className={styles.cancelButton}
              >
                Cancel
              </button>
              <button onClick={handleApply} className={styles.applyButton}>
                Apply Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameSettings;
