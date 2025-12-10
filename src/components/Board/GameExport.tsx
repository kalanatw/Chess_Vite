import { useState } from 'react';
import type { SeparatedMoves, ChessLesson } from '../../types/chess.types';
import { exportGameToJSON, importGameFromJSON, downloadJSON, uploadJSON } from '../../utils/gameSerializer';
import styles from './GameExport.module.scss';

interface GameExportProps {
  separatedMoves: SeparatedMoves;
  onImport: (lesson: ChessLesson) => void;
}

const GameExport: React.FC<GameExportProps> = ({ separatedMoves, onImport }) => {
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportMetadata, setExportMetadata] = useState({
    title: '',
    author: '',
    difficulty: 'beginner' as 'beginner' | 'intermediate' | 'advanced',
    description: '',
    tags: '',
  });

  const handleExport = () => {
    const tags = exportMetadata.tags.split(',').map(t => t.trim()).filter(t => t);
    const jsonString = exportGameToJSON(
      separatedMoves,
      {
        ...exportMetadata,
        tags,
      }
    );

    const filename = `${exportMetadata.title || 'chess-lesson'}-${Date.now()}.json`;
    downloadJSON(jsonString, filename);
    setShowExportModal(false);
  };

  const handleImport = async () => {
    try {
      const jsonString = await uploadJSON();
      const lesson = importGameFromJSON(jsonString);
      onImport(lesson);
      alert(`Lesson "${lesson.metadata.title}" imported successfully!`);
    } catch (error) {
      if (error instanceof Error) {
        alert(`Import failed: ${error.message}`);
      } else {
        alert('Import failed: Unknown error');
      }
    }
  };

  return (
    <>
      <div className={styles.gameExport}>
        <button onClick={() => setShowExportModal(true)} className="btn-secondary">
          Export Lesson
        </button>
        <button onClick={handleImport} className="btn-secondary">
          Import Lesson
        </button>
      </div>

      {showExportModal && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <h3>Export Chess Lesson</h3>

            <div className={styles.formGroup}>
              <label htmlFor="title">Lesson Title *</label>
              <input
                id="title"
                type="text"
                value={exportMetadata.title}
                onChange={(e) => setExportMetadata(prev => ({ ...prev, title: e.target.value }))}
                placeholder="e.g., Italian Opening for Beginners"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="author">Author</label>
              <input
                id="author"
                type="text"
                value={exportMetadata.author}
                onChange={(e) => setExportMetadata(prev => ({ ...prev, author: e.target.value }))}
                placeholder="Your name"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="difficulty">Difficulty Level</label>
              <select
                id="difficulty"
                value={exportMetadata.difficulty}
                onChange={(e) => setExportMetadata(prev => ({
                  ...prev,
                  difficulty: e.target.value as 'beginner' | 'intermediate' | 'advanced'
                }))}
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                value={exportMetadata.description}
                onChange={(e) => setExportMetadata(prev => ({ ...prev, description: e.target.value }))}
                placeholder="What does this lesson teach?"
                rows={3}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="tags">Tags (comma-separated)</label>
              <input
                id="tags"
                type="text"
                value={exportMetadata.tags}
                onChange={(e) => setExportMetadata(prev => ({ ...prev, tags: e.target.value }))}
                placeholder="e.g., opening, tactics, endgame"
              />
            </div>

            <div className={styles.modalActions}>
              <button onClick={() => setShowExportModal(false)} className="btn-secondary">
                Cancel
              </button>
              <button
                onClick={handleExport}
                className="btn-primary"
                disabled={!exportMetadata.title}
              >
                Export
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GameExport;
