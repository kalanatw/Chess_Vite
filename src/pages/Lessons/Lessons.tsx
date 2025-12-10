import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LESSON_TEMPLATES, getTemplatesByCategory } from '../../data/templates';
import TemplateCard from '../../components/Lessons/TemplateCard';
import type { ChessLesson } from '../../types/chess.types';
import styles from './Lessons.module.scss';

const Lessons = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleSelectLesson = (lesson: ChessLesson) => {
    // Store selected lesson in sessionStorage
    sessionStorage.setItem('selectedLesson', JSON.stringify(lesson));
    // Navigate to Play page
    navigate('/play');
  };

  const filteredTemplates = selectedCategory === 'all'
    ? LESSON_TEMPLATES
    : getTemplatesByCategory(selectedCategory);

  return (
    <div className={styles.lessons}>
      <div className="container">
        <header className={styles.header}>
          <h1>Chess Lessons</h1>
          <p>Learn chess step-by-step with guided lessons and hints</p>
        </header>

        <div className={styles.filters}>
          <button
            className={`${styles.filterBtn} ${selectedCategory === 'all' ? styles.active : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Lessons
          </button>
          <button
            className={`${styles.filterBtn} ${selectedCategory === 'opening' ? styles.active : ''}`}
            onClick={() => setSelectedCategory('opening')}
          >
            Openings
          </button>
          <button
            className={`${styles.filterBtn} ${selectedCategory === 'tactics' ? styles.active : ''}`}
            onClick={() => setSelectedCategory('tactics')}
          >
            Tactics
          </button>
          <button
            className={`${styles.filterBtn} ${selectedCategory === 'endgame' ? styles.active : ''}`}
            onClick={() => setSelectedCategory('endgame')}
          >
            Endgames
          </button>
          <button
            className={`${styles.filterBtn} ${selectedCategory === 'principles' ? styles.active : ''}`}
            onClick={() => setSelectedCategory('principles')}
          >
            Principles
          </button>
        </div>

        <div className={styles.templateGrid}>
          {filteredTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              lesson={template.lesson}
              onSelect={handleSelectLesson}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Lessons;
