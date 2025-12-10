import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { Chess } from 'chess.js';
import type {
  ChessGameState,
  GameStatus,
  ChessSquare,
  CapturedPieces,
  MaterialScore,
  TimerState,
  SeparatedMoves,
  EnhancedMove
} from '../types';

// Piece values for material calculation
const PIECE_VALUES: Record<string, number> = {
  p: 1, // Pawn
  n: 3, // Knight
  b: 3, // Bishop
  r: 5, // Rook
  q: 9, // Queen
  k: 0, // King (not counted)
};

export const useChessGame = (initialTime: number = 600) => { // Default 10 minutes
  const [game] = useState<Chess>(new Chess());
  const [gameState, setGameState] = useState<ChessGameState>({
    game,
    fen: game.fen(),
    turn: game.turn(),
    isCheck: game.inCheck(),
    isCheckmate: game.isCheckmate(),
    isDraw: game.isDraw(),
    isStalemate: game.isStalemate(),
    isGameOver: game.isGameOver(),
    status: 'active' as GameStatus,
    moveHistory: [],
  });

  const [capturedPieces, setCapturedPieces] = useState<CapturedPieces>({
    white: [],
    black: [],
  });

  const [materialScore, setMaterialScore] = useState<MaterialScore>({
    white: 39, // Starting material: 8 pawns + 2 rooks + 2 knights + 2 bishops + 1 queen
    black: 39,
    advantage: 0,
    advantageSide: 'equal',
  });

  const [timer, setTimer] = useState<TimerState>({
    white: initialTime,
    black: initialTime,
    isRunning: false,
    activePlayer: 'white',
  });

  const [separatedMoves, setSeparatedMoves] = useState<SeparatedMoves>({
    white: [],
    black: []
  });

  const timerIntervalRef = useRef<number | null>(null);

  // Derive legacy moveHistory from separatedMoves for backward compatibility
  const moveHistory = useMemo(() => {
    const history: string[] = [];
    const maxLength = Math.max(separatedMoves.white.length, separatedMoves.black.length);
    for (let i = 0; i < maxLength; i++) {
      if (separatedMoves.white[i]) history.push(separatedMoves.white[i].san);
      if (separatedMoves.black[i]) history.push(separatedMoves.black[i].san);
    }
    return history;
  }, [separatedMoves]);

  // Calculate material score
  const calculateMaterialScore = useCallback((captured: CapturedPieces): MaterialScore => {
    let whiteScore = 39; // Starting material
    let blackScore = 39;

    // Subtract captured pieces from opponent's score
    captured.white.forEach(piece => {
      const value = PIECE_VALUES[piece.toLowerCase()];
      blackScore -= value;
    });

    captured.black.forEach(piece => {
      const value = PIECE_VALUES[piece.toLowerCase()];
      whiteScore -= value;
    });

    const advantage = Math.abs(whiteScore - blackScore);
    const advantageSide = whiteScore > blackScore ? 'white' : blackScore > whiteScore ? 'black' : 'equal';

    return {
      white: whiteScore,
      black: blackScore,
      advantage,
      advantageSide,
    };
  }, []);

  // Update game state
  const updateGameState = useCallback(() => {
    const isCheck = game.inCheck();
    const isCheckmate = game.isCheckmate();
    const isDraw = game.isDraw();
    const isStalemate = game.isStalemate();
    const isGameOver = game.isGameOver();

    let status: GameStatus = 'active';
    if (isCheckmate) status = 'checkmate';
    else if (isStalemate) status = 'stalemate';
    else if (isDraw) {
      if (game.isInsufficientMaterial()) status = 'insufficient_material';
      else if (game.isThreefoldRepetition()) status = 'threefold_repetition';
      else status = 'draw';
    } else if (isCheck) status = 'check';

    setGameState({
      game,
      fen: game.fen(),
      turn: game.turn(),
      isCheck,
      isCheckmate,
      isDraw,
      isStalemate,
      isGameOver,
      status,
      moveHistory: moveHistory,
    });

    // Stop timer if game is over
    if (isGameOver) {
      pauseTimer();
    }
  }, [game, moveHistory]);

  // Make a move
  const makeMove = useCallback(
    (from: ChessSquare, to: ChessSquare, promotion?: string) => {
      try {
        const moveOptions: any = { from, to };

        // Only add promotion if explicitly provided
        if (promotion) {
          moveOptions.promotion = promotion;
        }

        const move = game.move(moveOptions);

        if (move) {
          // Create enhanced move object
          const color = move.color;
          const moveNumber = color === 'w'
            ? separatedMoves.white.length + 1
            : separatedMoves.black.length + 1;

          const enhancedMove: EnhancedMove = {
            moveNumber,
            color,
            san: move.san,
            from: move.from,
            to: move.to,
            piece: move.piece,
            captured: move.captured,
            promotion: move.promotion,
            isCheck: game.inCheck(),
            isCheckmate: game.isCheckmate(),
            fen: game.fen(),
            timestamp: Date.now()
          };

          // Update separated moves
          setSeparatedMoves(prev => ({
            ...prev,
            [color === 'w' ? 'white' : 'black']: [
              ...prev[color === 'w' ? 'white' : 'black'],
              enhancedMove
            ]
          }));

          // Track captured pieces
          if (move.captured) {
            const capturingColor = move.color === 'w' ? 'white' : 'black';
            const capturedPiece = move.captured;

            setCapturedPieces(prev => {
              const updated = {
                ...prev,
                [capturingColor]: [...prev[capturingColor], capturedPiece],
              };

              // Recalculate material score
              setMaterialScore(calculateMaterialScore(updated));

              return updated;
            });
          }

          // Switch timer to other player
          setTimer(prev => ({
            ...prev,
            activePlayer: prev.activePlayer === 'white' ? 'black' : 'white',
          }));

          updateGameState();
          return { success: true, from, to, promotion, captured: move.captured };
        }
        return { success: false, from, to, promotion };
      } catch (error) {
        console.error('Invalid move:', error);
        return { success: false, from, to, promotion };
      }
    },
    [game, updateGameState, calculateMaterialScore, separatedMoves]
  );

  // Timer functions
  const startTimer = useCallback(() => {
    setTimer(prev => ({ ...prev, isRunning: true }));
  }, []);

  const pauseTimer = useCallback(() => {
    setTimer(prev => ({ ...prev, isRunning: false }));
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  }, []);

  const resetTimer = useCallback((newTime?: number) => {
    const timeToSet = newTime !== undefined ? newTime : initialTime;
    setTimer({
      white: timeToSet,
      black: timeToSet,
      isRunning: false,
      activePlayer: 'white',
    });
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  }, [initialTime]);

  // Reset game
  const resetGame = useCallback(() => {
    game.reset();
    setCapturedPieces({ white: [], black: [] });
    setMaterialScore({
      white: 39,
      black: 39,
      advantage: 0,
      advantageSide: 'equal',
    });
    setSeparatedMoves({ white: [], black: [] });
    resetTimer();
    updateGameState();
  }, [game, updateGameState, resetTimer]);

  // Get legal moves for a piece at a specific square
  const getLegalMoves = useCallback((square: ChessSquare): ChessSquare[] => {
    try {
      const moves = game.moves({ square: square as any, verbose: true });
      return moves.map((move: any) => move.to as ChessSquare);
    } catch (error) {
      return [];
    }
  }, [game]);

  // Get game status message
  const getStatusMessage = useCallback(() => {
    const { status, turn } = gameState;
    const turnColor = turn === 'w' ? 'White' : 'Black';

    switch (status) {
      case 'checkmate':
        return `Checkmate! ${turn === 'w' ? 'Black' : 'White'} wins!`;
      case 'stalemate':
        return 'Game drawn by stalemate';
      case 'draw':
        return 'Game is a draw';
      case 'insufficient_material':
        return 'Draw by insufficient material';
      case 'threefold_repetition':
        return 'Draw by threefold repetition';
      case 'check':
        return `${turnColor} is in check`;
      default:
        return `${turnColor} to move`;
    }
  }, [gameState]);

  // Timer countdown effect
  useEffect(() => {
    if (timer.isRunning && !gameState.isGameOver) {
      timerIntervalRef.current = setInterval(() => {
        setTimer(prev => {
          const newTime = {
            ...prev,
            [prev.activePlayer]: Math.max(0, prev[prev.activePlayer] - 1),
          };

          // Check for timeout
          if (newTime[prev.activePlayer] === 0) {
            clearInterval(timerIntervalRef.current!);
            // Game over - time out
            return { ...newTime, isRunning: false };
          }

          return newTime;
        });
      }, 1000);

      return () => {
        if (timerIntervalRef.current) {
          clearInterval(timerIntervalRef.current);
        }
      };
    }
  }, [timer.isRunning, timer.activePlayer, gameState.isGameOver]);

  // Initialize game state
  useEffect(() => {
    updateGameState();
  }, [updateGameState]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, []);

  return {
    gameState,
    capturedPieces,
    materialScore,
    timer,
    separatedMoves,
    makeMove,
    resetGame,
    getStatusMessage,
    getLegalMoves,
    startTimer,
    pauseTimer,
    resetTimer,
  };
};
