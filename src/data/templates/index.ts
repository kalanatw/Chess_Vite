import italianOpening from './italian-opening.json';
import scholarsMate from './scholars-mate.json';
import openingPrinciples from './opening-principles.json';
import knightFork from './knight-fork.json';
import backRankMate from './back-rank-mate.json';

import type { ChessLesson } from '../../types/chess.types';

export interface TemplateMetadata {
  id: string;
  lesson: ChessLesson;
  thumbnail?: string;
  category: 'opening' | 'tactics' | 'endgame' | 'principles';
}

export const LESSON_TEMPLATES: TemplateMetadata[] = [
  {
    id: 'italian-opening',
    lesson: italianOpening as ChessLesson,
    category: 'opening'
  },
  {
    id: 'scholars-mate',
    lesson: scholarsMate as ChessLesson,
    category: 'tactics'
  },
  {
    id: 'opening-principles',
    lesson: openingPrinciples as ChessLesson,
    category: 'principles'
  },
  {
    id: 'knight-fork',
    lesson: knightFork as ChessLesson,
    category: 'tactics'
  },
  {
    id: 'back-rank-mate',
    lesson: backRankMate as ChessLesson,
    category: 'endgame'
  }
];

export const getTemplateById = (id: string): ChessLesson | undefined => {
  return LESSON_TEMPLATES.find(t => t.id === id)?.lesson;
};

export const getTemplatesByCategory = (category: string): TemplateMetadata[] => {
  return LESSON_TEMPLATES.filter(t => t.category === category);
};

export const getTemplatesByDifficulty = (difficulty: string): TemplateMetadata[] => {
  return LESSON_TEMPLATES.filter(t => t.lesson.metadata.difficulty === difficulty);
};
