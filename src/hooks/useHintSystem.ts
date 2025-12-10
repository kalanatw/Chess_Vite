import { useState, useCallback, useMemo } from 'react';
import type { MoveHint, SeparatedMoves } from '../types/chess.types';

interface HintSystemState {
  availableHints: MoveHint[];
  currentHint: MoveHint | null;
  revealLevel: 'hidden' | 'subtle' | 'moderate' | 'explicit';
  hintsUsed: number;
}

export const useHintSystem = (
  _separatedMoves: SeparatedMoves,
  currentMoveIndex: number,
  allHints: MoveHint[]
) => {
  const [hintState, setHintState] = useState<HintSystemState>({
    availableHints: [],
    currentHint: null,
    revealLevel: 'hidden',
    hintsUsed: 0,
  });

  // Get hints for current position
  const hintsForCurrentMove = useMemo(() => {
    const isWhiteMove = currentMoveIndex % 2 === 0;
    const moveNumber = Math.floor(currentMoveIndex / 2) + 1;
    const color = isWhiteMove ? 'w' : 'b';

    return allHints.filter(hint =>
      hint.moveNumber === moveNumber && hint.color === color
    );
  }, [currentMoveIndex, allHints]);

  // Show hint at specific level
  const revealHint = useCallback((level: 'subtle' | 'moderate' | 'explicit') => {
    const hint = hintsForCurrentMove.find(h => h.level === level) || hintsForCurrentMove[0];

    if (hint) {
      setHintState(prev => ({
        ...prev,
        currentHint: hint,
        revealLevel: level,
        hintsUsed: prev.hintsUsed + 1,
      }));
    }
  }, [hintsForCurrentMove]);

  // Progressive hint reveal (start subtle, increase to explicit)
  const getNextHint = useCallback(() => {
    const levels: Array<'subtle' | 'moderate' | 'explicit'> = ['subtle', 'moderate', 'explicit'];
    const currentLevelIndex = levels.indexOf(hintState.revealLevel as any);
    const nextLevel = levels[Math.min(currentLevelIndex + 1, levels.length - 1)];

    revealHint(nextLevel);
  }, [hintState.revealLevel, revealHint]);

  // Hide hint
  const hideHint = useCallback(() => {
    setHintState(prev => ({
      ...prev,
      currentHint: null,
      revealLevel: 'hidden',
    }));
  }, []);

  // Reset hints
  const resetHints = useCallback(() => {
    setHintState({
      availableHints: [],
      currentHint: null,
      revealLevel: 'hidden',
      hintsUsed: 0,
    });
  }, []);

  return {
    hintState,
    hintsForCurrentMove,
    revealHint,
    getNextHint,
    hideHint,
    resetHints,
  };
};
