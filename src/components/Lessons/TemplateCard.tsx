import type React from 'react';
import type { ChessLesson } from '../../types/chess.types';
import styles from './TemplateCard.module.scss';

interface TemplateCardProps {
  lesson: ChessLesson;
  onSelect: (lesson: ChessLesson) => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ lesson, onSelect }) => {
  const { metadata } = lesson;

  const getDifficultyColor = () => {
    switch (metadata.difficulty) {
      case 'beginner': return styles.beginner;
      case 'intermediate': return styles.intermediate;
      case 'advanced': return styles.advanced;
      default: return '';
    }
  };

  const totalMoves = lesson.moves.white.length + lesson.moves.black.length;

  return (
    <div className={styles.card} onClick={() => onSelect(lesson)}>
      <div className={styles.header}>
        <h3 className={styles.title}>{metadata.title}</h3>
        <span className={`${styles.difficulty} ${getDifficultyColor()}`}>
          {metadata.difficulty}
        </span>
      </div>

      <p className={styles.description}>{metadata.description}</p>

      <div className={styles.metadata}>
        <span className={styles.moves}>{totalMoves} moves</span>
        <span className={styles.hints}>{lesson.hints.length} hints</span>
      </div>

      <div className={styles.tags}>
        {metadata.tags.map((tag, index) => (
          <span key={index} className={styles.tag}>{tag}</span>
        ))}
      </div>

      <button className="btn-primary" onClick={(e) => {
        e.stopPropagation();
        onSelect(lesson);
      }}>
        Start Lesson
      </button>
    </div>
  );
};

export default TemplateCard;
