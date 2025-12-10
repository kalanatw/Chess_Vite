import { useState, useCallback, useEffect } from 'react';
import { Chess } from 'chess.js';
import type { SeparatedMoves, EnhancedMove } from '../types/chess.types';

interface ReplayState {
  currentMoveIndex: number;      // Current position in replay (-1 = start)
  totalMoves: number;            // Total number of half-moves
  isReplaying: boolean;          // Is replay mode active
  isPlaying: boolean;            // Is auto-play running
  playbackSpeed: number;         // Milliseconds between moves (default: 1000)
}

export const useGameReplay = (separatedMoves: SeparatedMoves) => {
  const [replayState, setReplayState] = useState<ReplayState>({
    currentMoveIndex: -1,        // -1 means starting position
    totalMoves: 0,
    isReplaying: false,
    isPlaying: false,
    playbackSpeed: 1000,
  });

  const [replayGame, setReplayGame] = useState<Chess>(new Chess());

  // Calculate total moves (interleaved count)
  useEffect(() => {
    const total = separatedMoves.white.length + separatedMoves.black.length;
    setReplayState(prev => ({ ...prev, totalMoves: total }));
  }, [separatedMoves]);

  // Get move at index (interleaved: 0=white's 1st, 1=black's 1st, 2=white's 2nd, etc.)
  const getMoveAtIndex = useCallback((index: number): EnhancedMove | null => {
    if (index < 0) return null;
    const isWhiteMove = index % 2 === 0;
    const moveNumber = Math.floor(index / 2);

    if (isWhiteMove) {
      return separatedMoves.white[moveNumber] || null;
    } else {
      return separatedMoves.black[moveNumber] || null;
    }
  }, [separatedMoves]);

  // Go to specific move index
  const goToMove = useCallback((index: number) => {
    const game = new Chess();

    // Replay all moves up to index
    for (let i = 0; i <= index; i++) {
      const move = getMoveAtIndex(i);
      if (move) {
        game.move({ from: move.from, to: move.to, promotion: move.promotion });
      }
    }

    setReplayGame(game);
    setReplayState(prev => ({
      ...prev,
      currentMoveIndex: index,
      isReplaying: true
    }));
  }, [getMoveAtIndex]);

  // Navigation functions
  const goToStart = useCallback(() => goToMove(-1), [goToMove]);
  const goToEnd = useCallback(() => goToMove(replayState.totalMoves - 1), [goToMove, replayState.totalMoves]);

  const goToPrevious = useCallback(() => {
    if (replayState.currentMoveIndex > -1) {
      goToMove(replayState.currentMoveIndex - 1);
    }
  }, [replayState.currentMoveIndex, goToMove]);

  const goToNext = useCallback(() => {
    if (replayState.currentMoveIndex < replayState.totalMoves - 1) {
      goToMove(replayState.currentMoveIndex + 1);
    }
  }, [replayState.currentMoveIndex, replayState.totalMoves, goToMove]);

  // Auto-play control
  const play = useCallback(() => {
    setReplayState(prev => ({ ...prev, isPlaying: true }));
  }, []);

  const pause = useCallback(() => {
    setReplayState(prev => ({ ...prev, isPlaying: false }));
  }, []);

  const exitReplay = useCallback(() => {
    setReplayState({
      currentMoveIndex: -1,
      totalMoves: replayState.totalMoves,
      isReplaying: false,
      isPlaying: false,
      playbackSpeed: 1000,
    });
  }, [replayState.totalMoves]);

  const setPlaybackSpeed = useCallback((speed: number) => {
    setReplayState(prev => ({ ...prev, playbackSpeed: speed }));
  }, []);

  // Auto-play timer
  useEffect(() => {
    if (!replayState.isPlaying) return;

    const timer = setTimeout(() => {
      if (replayState.currentMoveIndex < replayState.totalMoves - 1) {
        goToNext();
      } else {
        pause(); // Stop at end
      }
    }, replayState.playbackSpeed);

    return () => clearTimeout(timer);
  }, [replayState.isPlaying, replayState.currentMoveIndex, replayState.totalMoves, replayState.playbackSpeed, goToNext, pause]);

  return {
    replayState,
    replayGame,
    getMoveAtIndex,
    goToMove,
    goToStart,
    goToEnd,
    goToPrevious,
    goToNext,
    play,
    pause,
    exitReplay,
    setPlaybackSpeed,
  };
};
