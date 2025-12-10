import { useState, useCallback, useMemo } from 'react';
import type { ChessLesson, EnhancedMove, ChessSquare } from '../types/chess.types';

export interface LessonPracticeState {
  isPracticeMode: boolean;
  playerColor: 'w' | 'b' | null;
  currentLessonMoveIndex: number;  // Index in the interleaved move sequence
  currentAttempts: number;          // Wrong attempts at current move
  lastMoveResult: 'correct' | 'incorrect' | null;
  lesson: ChessLesson | null;
  mistakes: number;                 // Total mistakes made
  hintsUsed: number;                // Total hints used
  isComplete: boolean;              // Lesson completed
}

export interface ValidationResult {
  isCorrect: boolean;
  expectedMove: EnhancedMove | null;
  message: string;
}

export const useLessonPractice = () => {
  const [practiceState, setPracticeState] = useState<LessonPracticeState>({
    isPracticeMode: false,
    playerColor: null,
    currentLessonMoveIndex: -1,    // -1 means not started
    currentAttempts: 0,
    lastMoveResult: null,
    lesson: null,
    mistakes: 0,
    hintsUsed: 0,
    isComplete: false,
  });

  // Start practice mode with a lesson and chosen color
  const startPractice = useCallback((lesson: ChessLesson, playerColor: 'w' | 'b') => {
    setPracticeState({
      isPracticeMode: true,
      playerColor,
      currentLessonMoveIndex: playerColor === 'w' ? 0 : -1, // If playing white, start at move 0; if black, wait for white's move
      currentAttempts: 0,
      lastMoveResult: null,
      lesson,
      mistakes: 0,
      hintsUsed: 0,
      isComplete: false,
    });
  }, []);

  // Get the current expected move (the move the player should make)
  const getCurrentExpectedMove = useCallback((): EnhancedMove | null => {
    if (!practiceState.lesson || practiceState.currentLessonMoveIndex < 0) {
      return null;
    }

    const { currentLessonMoveIndex, lesson } = practiceState;
    const isWhiteMove = currentLessonMoveIndex % 2 === 0;
    const moveNumber = Math.floor(currentLessonMoveIndex / 2);

    if (isWhiteMove) {
      return lesson.moves.white[moveNumber] || null;
    } else {
      return lesson.moves.black[moveNumber] || null;
    }
  }, [practiceState]);

  // Check if it's the player's turn
  const isPlayerTurn = useCallback((): boolean => {
    if (!practiceState.isPracticeMode || !practiceState.playerColor) {
      return false;
    }

    const expectedMove = getCurrentExpectedMove();
    if (!expectedMove) return false;

    return expectedMove.color === practiceState.playerColor;
  }, [practiceState.isPracticeMode, practiceState.playerColor, getCurrentExpectedMove]);

  // Validate a move against the expected lesson move
  const validateMove = useCallback((from: ChessSquare, to: ChessSquare, promotion?: string): ValidationResult => {
    const expectedMove = getCurrentExpectedMove();

    if (!expectedMove) {
      return {
        isCorrect: false,
        expectedMove: null,
        message: 'No expected move found',
      };
    }

    // Normalize promotion (chess.js uses lowercase, default to 'q')
    const normalizedPromotion = (promotion || 'q').toLowerCase();
    const expectedPromotion = (expectedMove.promotion || 'q').toLowerCase();

    // Compare move components
    const isCorrect =
      expectedMove.from === from &&
      expectedMove.to === to &&
      expectedPromotion === normalizedPromotion;

    return {
      isCorrect,
      expectedMove,
      message: isCorrect
        ? 'Correct move!'
        : `Expected ${expectedMove.san}`,
    };
  }, [getCurrentExpectedMove]);

  // Record an incorrect attempt
  const recordIncorrectAttempt = useCallback(() => {
    setPracticeState(prev => ({
      ...prev,
      currentAttempts: prev.currentAttempts + 1,
      mistakes: prev.mistakes + 1,
      lastMoveResult: 'incorrect',
    }));
  }, []);

  // Advance to the next move after a correct player move
  const advanceToNextMove = useCallback(() => {
    setPracticeState(prev => {
      const nextIndex = prev.currentLessonMoveIndex + 1;
      const totalMoves = prev.lesson
        ? prev.lesson.moves.white.length + prev.lesson.moves.black.length
        : 0;

      // Check if lesson is complete
      const isComplete = nextIndex >= totalMoves;

      return {
        ...prev,
        currentLessonMoveIndex: nextIndex,
        currentAttempts: 0,  // Reset attempts for next move
        lastMoveResult: 'correct',
        isComplete,
      };
    });
  }, []);

  // Get the next opponent move (to be played automatically)
  const getOpponentMove = useCallback((): EnhancedMove | null => {
    if (!practiceState.lesson) return null;

    // The opponent's move is one ahead of current index
    const nextIndex = practiceState.currentLessonMoveIndex + 1;
    const isWhiteMove = nextIndex % 2 === 0;
    const moveNumber = Math.floor(nextIndex / 2);

    if (isWhiteMove) {
      return practiceState.lesson.moves.white[moveNumber] || null;
    } else {
      return practiceState.lesson.moves.black[moveNumber] || null;
    }
  }, [practiceState]);

  // Play opponent's move (called after player makes correct move)
  const playOpponentMoveAndAdvance = useCallback(() => {
    const opponentMove = getOpponentMove();
    if (!opponentMove) return null;

    // Advance the index to include the opponent's move
    setPracticeState(prev => {
      const nextIndex = prev.currentLessonMoveIndex + 1;
      const totalMoves = prev.lesson
        ? prev.lesson.moves.white.length + prev.lesson.moves.black.length
        : 0;

      const isComplete = nextIndex >= totalMoves;

      return {
        ...prev,
        currentLessonMoveIndex: nextIndex,
        currentAttempts: 0,
        isComplete,
      };
    });

    return opponentMove;
  }, [getOpponentMove]);

  // Record that a hint was used
  const recordHintUsed = useCallback(() => {
    setPracticeState(prev => ({
      ...prev,
      hintsUsed: prev.hintsUsed + 1,
    }));
  }, []);

  // Reset practice state
  const resetPractice = useCallback(() => {
    setPracticeState({
      isPracticeMode: false,
      playerColor: null,
      currentLessonMoveIndex: -1,
      currentAttempts: 0,
      lastMoveResult: null,
      lesson: null,
      mistakes: 0,
      hintsUsed: 0,
      isComplete: false,
    });
  }, []);

  // Exit practice mode (keep stats for display)
  const exitPractice = useCallback(() => {
    setPracticeState(prev => ({
      ...prev,
      isPracticeMode: false,
    }));
  }, []);

  // Calculate accuracy percentage
  const accuracy = useMemo(() => {
    if (practiceState.currentLessonMoveIndex <= 0) return 100;

    const totalPlayerMoves = Math.ceil(practiceState.currentLessonMoveIndex / 2);
    const correctMoves = totalPlayerMoves - Math.floor(practiceState.mistakes);
    return Math.round((correctMoves / totalPlayerMoves) * 100);
  }, [practiceState.currentLessonMoveIndex, practiceState.mistakes]);

  // Get current move number (1-indexed, player perspective)
  const currentPlayerMoveNumber = useMemo(() => {
    if (practiceState.currentLessonMoveIndex < 0) return 0;
    return Math.floor(practiceState.currentLessonMoveIndex / 2) + 1;
  }, [practiceState.currentLessonMoveIndex]);

  // Get total player moves in lesson
  const totalPlayerMoves = useMemo(() => {
    if (!practiceState.lesson) return 0;

    const { white, black } = practiceState.lesson.moves;
    return practiceState.playerColor === 'w' ? white.length : black.length;
  }, [practiceState.lesson, practiceState.playerColor]);

  return {
    practiceState,
    startPractice,
    getCurrentExpectedMove,
    isPlayerTurn,
    validateMove,
    recordIncorrectAttempt,
    advanceToNextMove,
    getOpponentMove,
    playOpponentMoveAndAdvance,
    recordHintUsed,
    resetPractice,
    exitPractice,
    accuracy,
    currentPlayerMoveNumber,
    totalPlayerMoves,
  };
};
