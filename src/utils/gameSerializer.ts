import type { ChessLesson, SeparatedMoves, MoveHint } from '../types/chess.types';

export const exportGameToJSON = (
  separatedMoves: SeparatedMoves,
  metadata?: {
    title?: string;
    author?: string;
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    description?: string;
    tags?: string[];
  },
  hints?: MoveHint[],
  annotations?: any
): string => {
  const lesson: ChessLesson = {
    metadata: {
      title: metadata?.title || 'Untitled Lesson',
      author: metadata?.author || 'Anonymous',
      difficulty: metadata?.difficulty || 'beginner',
      description: metadata?.description || '',
      tags: metadata?.tags || [],
      createdAt: new Date().toISOString(),
      version: '1.0',
    },
    startPosition: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', // Standard start
    moves: separatedMoves,
    hints: hints || [],
    annotations: annotations || {},
  };

  return JSON.stringify(lesson, null, 2);
};

export const importGameFromJSON = (jsonString: string): ChessLesson => {
  try {
    const lesson: ChessLesson = JSON.parse(jsonString);

    // Validation
    if (!lesson.moves || !lesson.metadata) {
      throw new Error('Invalid lesson format: missing required fields');
    }

    if (!lesson.moves.white || !lesson.moves.black) {
      throw new Error('Invalid lesson format: moves must have white and black arrays');
    }

    // Validate version compatibility
    if (lesson.metadata.version !== '1.0') {
      console.warn(`Lesson version ${lesson.metadata.version} may not be fully compatible`);
    }

    return lesson;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to import lesson: ${error.message}`);
    }
    throw new Error('Failed to import lesson: Unknown error');
  }
};

export const downloadJSON = (jsonString: string, filename: string) => {
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const uploadJSON = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';

    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) {
        reject(new Error('No file selected'));
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        resolve(content);
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    };

    input.click();
  });
};
