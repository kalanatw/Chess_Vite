import { useState, useEffect, useCallback } from 'react';
import type { Square } from 'chess.js';
import { useChessGame } from '../../hooks';
import { useGameReplay } from '../../hooks/useGameReplay';
import { useHintSystem } from '../../hooks/useHintSystem';
import { useLessonPractice } from '../../hooks/useLessonPractice';
import { useChessAnimations } from '../../hooks/useChessAnimations';
import type { PieceType } from '../../types/animations';
// import Timer from './Timer';
// import ScoreCard from './ScoreCard';
import GameSettings from './GameSettings';
import CustomChessBoard from './CustomChessBoard';
import MoveReplayControls from './MoveReplayControls';
import GameExport from './GameExport';
import HintModal from '../Modals/HintModal';
import ColorSelectionModal from './ColorSelectionModal';
// import LessonProgressBar from './LessonProgressBar';
import MoveFeedback from './MoveFeedback';
import LessonCompletionModal from './LessonCompletionModal';
import LessonPanel from './LessonPanel';
import LessonDrawer from './LessonDrawer';
import FloatingHintButton from './FloatingHintButton';
import FloatingPlayButton from './FloatingPlayButton';
import AppGrid from '../Layout/AppGrid';
import MissionHud from '../MissionHud/MissionHud';
import HudToggle from '../MissionHud/HudToggle';
import HudTimer from '../MissionHud/HudTimer';
import hudStyles from '../MissionHud/MissionHud.module.scss';
import HudMaterial from '../MissionHud/HudMaterial';
import HudProgress from '../MissionHud/HudProgress';
import HudStory from '../MissionHud/HudStory';
import { requestBrowserFullscreen, onFullscreenChange } from '../../services/fullscreenService';
import type { ChessLesson, MoveHint } from '../../types/chess.types';
import { fenToPosition } from '../../utils/chessHelpers';
import styles from './ChessBoard.module.scss';

const ChessBoard = () => {
  const {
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
    pauseTimer: _pauseTimer,
    resetTimer,
  } = useChessGame();

  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [legalMoves, setLegalMoves] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [_draggedPiece, setDraggedPiece] = useState<Square | null>(null);
  const [isReplayMode, setIsReplayMode] = useState(false);
  const [lessonHints, setLessonHints] = useState<MoveHint[]>([]);

  // Practice mode state
  const [showColorSelection, setShowColorSelection] = useState(false);
  const [pendingLesson, setPendingLesson] = useState<ChessLesson | null>(null);
  const [moveFeedback, setMoveFeedback] = useState<{ isCorrect: boolean | null; message?: string }>({ isCorrect: null });
  const [waitingForOpponent, setWaitingForOpponent] = useState(false);

  // Responsive layout state
  const [isLessonDrawerOpen, setIsLessonDrawerOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Mission HUD state
  const [isHudOpen, setIsHudOpen] = useState(true);
  const [isHudCompact, _setIsHudCompact] = useState(false);
  const [isBoardMaximized, setIsBoardMaximized] = useState(false);

  // Initialize replay system
  const {
    replayState,
    replayGame,
    goToMove,
    goToStart,
    goToEnd,
    goToPrevious,
    goToNext,
    play,
    pause,
    exitReplay,
    setPlaybackSpeed,
  } = useGameReplay(separatedMoves);

  // Initialize hint system
  const {
    hintState,
    hintsForCurrentMove,
    getNextHint,
    hideHint,
    revealHint,
  } = useHintSystem(separatedMoves, replayState.currentMoveIndex, lessonHints);

  // Initialize practice system
  const {
    practiceState,
    startPractice,
    getCurrentExpectedMove: _getCurrentExpectedMove,
    isPlayerTurn,
    validateMove,
    recordIncorrectAttempt,
    advanceToNextMove,
    playOpponentMoveAndAdvance,
    recordHintUsed,
    resetPractice,
    accuracy,
    currentPlayerMoveNumber,
    totalPlayerMoves,
  } = useLessonPractice();

  // Initialize animation system
  const { animationState, triggerPieceAnimation } = useChessAnimations({
    onAnimationComplete: () => {
      // Animation finished, piece is now at destination
    }
  });

  // Load lesson from sessionStorage on mount
  useEffect(() => {
    const storedLesson = sessionStorage.getItem('selectedLesson');
    if (storedLesson) {
      try {
        const lesson = JSON.parse(storedLesson) as ChessLesson;
        handleImportLesson(lesson);
        // Clear from storage after loading
        sessionStorage.removeItem('selectedLesson');
      } catch (error) {
        console.error('Failed to load lesson:', error);
      }
    }
  }, []); // Empty dependency array - only run on mount

  // Media query for responsive layout
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Listen for F11 key and fullscreen changes
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'F11') {
        e.preventDefault();
        requestBrowserFullscreen(document.documentElement);
      }
    };

    const cleanup = onFullscreenChange((isFs) => {
      console.log('Fullscreen changed:', isFs);
    });

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      cleanup();
    };
  }, []);

  const handleApplySettings = (timeInSeconds: number) => {
    resetTimer(timeInSeconds);
  };

  // Helper to trigger animation after a move
  const animateMove = useCallback((from: Square, to: Square, piece: string, captured?: string) => {
    const pieceType = piece[1].toLowerCase() as PieceType;
    const color = piece[0] as 'w' | 'b';

    triggerPieceAnimation({
      piece: pieceType,
      color,
      from,
      to,
      captured: captured as PieceType | undefined,
      isCheck: gameState.isCheck,
      isCheckmate: gameState.isCheckmate
    });
  }, [triggerPieceAnimation, gameState.isCheck, gameState.isCheckmate]);

  const handleImportLesson = (lesson: ChessLesson) => {
    // Store lesson and show color selection modal for practice mode
    setPendingLesson(lesson);
    setLessonHints(lesson.hints);
    setShowColorSelection(true);
  };

  // Handle color selection for practice mode
  const handleColorSelection = useCallback((color: 'w' | 'b') => {
    if (!pendingLesson) return;

    // Reset game state
    resetGame();
    resetPractice();

    // Start practice mode with selected color
    startPractice(pendingLesson, color);

    // If playing as black, auto-play white's first move after a delay
    if (color === 'b') {
      setWaitingForOpponent(true);
      setTimeout(() => {
        const firstMove = pendingLesson.moves.white[0];
        if (firstMove) {
          makeMove(firstMove.from as Square, firstMove.to as Square, firstMove.promotion);
          playOpponentMoveAndAdvance();
        }
        setWaitingForOpponent(false);
      }, 800);
    }

    // Close modal
    setShowColorSelection(false);
    setPendingLesson(null);
  }, [pendingLesson, resetGame, resetPractice, startPractice, playOpponentMoveAndAdvance, makeMove]);

  const onSquareClick = (square: Square) => {
    // Prevent moves while waiting for opponent in practice mode
    if (practiceState.isPracticeMode && waitingForOpponent) {
      return;
    }

    // If a square is already selected
    if (selectedSquare) {
      // In practice mode, validate against expected move first
      if (practiceState.isPracticeMode && isPlayerTurn()) {
        const validation = validateMove(selectedSquare, square);

        if (validation.isCorrect) {
          // Correct move - make it and advance
          // Check if this is a pawn promotion (pawn reaching last rank)
          const isLastRank = square[1] === '8' || square[1] === '1';
          const isPawnPromotion = isLastRank && (selectedSquare[1] === '7' || selectedSquare[1] === '2');

          // Get piece info BEFORE making the move
          const currentPosition = fenToPosition(gameState.fen);
          const movingPiece = currentPosition[selectedSquare];

          const result = makeMove(selectedSquare, square, isPawnPromotion ? 'q' : undefined);

          if (result.success) {
            // Trigger animation
            if (movingPiece) {
              animateMove(selectedSquare, square, movingPiece, result.captured);
            }

            setMoveFeedback({ isCorrect: true, message: 'Correct move!' });
            advanceToNextMove();

            // Auto-close mobile drawer
            setIsLessonDrawerOpen(false);

            // Clear selection
            setSelectedSquare(null);
            setLegalMoves([]);

            // Auto-play opponent's move after delay
            setWaitingForOpponent(true);
            setTimeout(() => {
              const opponentMove = playOpponentMoveAndAdvance();
              if (opponentMove) {
                // Get piece info BEFORE making opponent's move
                const currentPosition = fenToPosition(gameState.fen);
                const opponentPiece = currentPosition[opponentMove.from];

                const result = makeMove(
                  opponentMove.from as Square,
                  opponentMove.to as Square,
                  opponentMove.promotion
                );

                // Trigger animation for opponent's move
                if (result.success && opponentPiece) {
                  animateMove(
                    opponentMove.from as Square,
                    opponentMove.to as Square,
                    opponentPiece,
                    result.captured
                  );
                }
              }
              setWaitingForOpponent(false);
            }, 800);
          }
        } else {
          // Incorrect move
          setMoveFeedback({ isCorrect: false, message: validation.message });
          recordIncorrectAttempt();

          // Show progressive hints after wrong attempts
          if (practiceState.currentAttempts === 0) {
            revealHint('subtle');
          } else if (practiceState.currentAttempts === 2) {
            revealHint('moderate');
          } else if (practiceState.currentAttempts === 4) {
            revealHint('explicit');
          }

          // Clear selection but keep legal moves showing
          setSelectedSquare(null);
          setLegalMoves([]);
        }
      } else {
        // Normal mode - try to make a move
        // Check if this is a pawn promotion (pawn reaching last rank)
        const isLastRank = square[1] === '8' || square[1] === '1';
        const isPawnPromotion = isLastRank && (selectedSquare[1] === '7' || selectedSquare[1] === '2');

        // Get piece info BEFORE making the move
        const currentPosition = fenToPosition(gameState.fen);
        const movingPiece = currentPosition[selectedSquare];

        const result = makeMove(selectedSquare, square, isPawnPromotion ? 'q' : undefined);

        if (result.success) {
          // Trigger animation
          if (movingPiece) {
            animateMove(selectedSquare, square, movingPiece, result.captured);
          }

          // Auto-start timer on first move
          if (!timer.isRunning && gameState.moveHistory.length === 0) {
            startTimer();
          }
          // Clear selection after successful move
          setSelectedSquare(null);
          setLegalMoves([]);
        } else {
          // If move failed, check if clicked square has a piece of current player
          const piece = gameState.game.get(square);
          if (piece && piece.color === gameState.turn) {
            // Select the new piece
            setSelectedSquare(square);
            const moves = getLegalMoves(square);
            setLegalMoves(moves);
          } else {
            // Clear selection if clicked on empty or opponent's piece
            setSelectedSquare(null);
            setLegalMoves([]);
          }
        }
      }
    } else {
      // No square selected, select this square if it has a piece of current player
      const piece = gameState.game.get(square);
      if (piece && piece.color === gameState.turn) {
        setSelectedSquare(square);
        const moves = getLegalMoves(square);
        setLegalMoves(moves);
      }
    }
  };

  const onPieceDragBegin = (_piece: string, sourceSquare: Square) => {
    setIsDragging(true);
    setDraggedPiece(sourceSquare);
    // Show legal moves for the dragged piece
    const moves = getLegalMoves(sourceSquare);
    setLegalMoves(moves);
  };

  const onPieceDragEnd = () => {
    setIsDragging(false);
    setDraggedPiece(null);
    setLegalMoves([]);
  };

  const onPieceDrop = (sourceSquare: Square, targetSquare: Square): boolean => {
    // Prevent moves while waiting for opponent in practice mode
    if (practiceState.isPracticeMode && waitingForOpponent) {
      onPieceDragEnd();
      return false;
    }

    // Validate source !== target
    if (sourceSquare === targetSquare) {
      onPieceDragEnd();
      return false;
    }

    // In practice mode, validate against expected move first
    if (practiceState.isPracticeMode && isPlayerTurn()) {
      const validation = validateMove(sourceSquare, targetSquare);

      if (validation.isCorrect) {
        // Correct move
        // Check if this is a pawn promotion (pawn reaching last rank)
        const isLastRank = targetSquare[1] === '8' || targetSquare[1] === '1';
        const isPawnPromotion = isLastRank && (sourceSquare[1] === '7' || sourceSquare[1] === '2');

        const result = makeMove(sourceSquare, targetSquare, isPawnPromotion ? 'q' : undefined);

        if (result.success) {
          setMoveFeedback({ isCorrect: true, message: 'Correct move!' });
          advanceToNextMove();

          // Auto-close mobile drawer
          setIsLessonDrawerOpen(false);

          // Auto-play opponent's move after delay
          setWaitingForOpponent(true);
          setTimeout(() => {
            const opponentMove = playOpponentMoveAndAdvance();
            if (opponentMove) {
              makeMove(
                opponentMove.from as Square,
                opponentMove.to as Square,
                opponentMove.promotion
              );
            }
            setWaitingForOpponent(false);
          }, 800);
        }

        onPieceDragEnd();
        setSelectedSquare(null);
        return result.success;
      } else {
        // Incorrect move
        setMoveFeedback({ isCorrect: false, message: validation.message });
        recordIncorrectAttempt();

        // Show progressive hints after wrong attempts
        if (practiceState.currentAttempts === 0) {
          revealHint('subtle');
        } else if (practiceState.currentAttempts === 2) {
          revealHint('moderate');
        } else if (practiceState.currentAttempts === 4) {
          revealHint('explicit');
        }

        onPieceDragEnd();
        setSelectedSquare(null);
        return false; // Snapback
      }
    }

    // Normal mode
    // Check if this is a pawn promotion (pawn reaching last rank)
    const isLastRank = targetSquare[1] === '8' || targetSquare[1] === '1';
    const isPawnPromotion = isLastRank && (sourceSquare[1] === '7' || sourceSquare[1] === '2');

    const result = makeMove(sourceSquare, targetSquare, isPawnPromotion ? 'q' : undefined);

    if (result.success) {
      // Auto-start timer on first move
      if (!timer.isRunning && gameState.moveHistory.length === 0) {
        startTimer();
      }
    }

    // Clean up drag state
    onPieceDragEnd();

    // Clear selection after drag-and-drop
    setSelectedSquare(null);

    return result.success;
  };

  // Handle showing answer (explicit hint) in practice mode
  const handleShowAnswer = useCallback(() => {
    revealHint('explicit');
    recordHintUsed();
  }, [revealHint, recordHintUsed]);

  // Handle hint request
  const handleGetHint = useCallback(() => {
    getNextHint();
    recordHintUsed();
  }, [getNextHint, recordHintUsed]);

  // Handle lesson completion
  const handleTryAgain = useCallback(() => {
    if (practiceState.lesson) {
      resetGame();
      resetPractice();
      startPractice(practiceState.lesson, practiceState.playerColor!);
    }
  }, [practiceState.lesson, practiceState.playerColor, resetGame, resetPractice, startPractice]);

  const handleExitPractice = useCallback(() => {
    resetPractice();
    resetGame();
  }, [resetPractice, resetGame]);

  // Handle hover to show legal moves
  const handleMouseoverSquare = useCallback((square: Square, piece: string | null) => {
    // Don't show hover effects during drag, replay, or when game is over
    if (isDragging || isReplayMode || gameState.isGameOver || waitingForOpponent) return;

    // Only show legal moves for pieces that can be moved
    if (piece) {
      const pieceColor = piece[0] as 'w' | 'b';
      // Only show legal moves for the current player's pieces
      if (pieceColor === gameState.turn) {
        const moves = getLegalMoves(square);
        setLegalMoves(moves);
      }
    }
  }, [isDragging, isReplayMode, gameState.isGameOver, gameState.turn, waitingForOpponent, getLegalMoves]);

  const handleMouseoutSquare = useCallback(() => {
    // Clear legal moves on hover out, but only if no square is selected
    if (!selectedSquare && !isDragging) {
      setLegalMoves([]);
    }
  }, [selectedSquare, isDragging]);

  // Handle playing the hinted move
  const handlePlayHint = useCallback(() => {
    if (!hintState.currentHint?.bestMove) return;

    try {
      // Use chess.js to parse the SAN move
      const move = gameState.game.move(hintState.currentHint.bestMove);

      if (move) {
        // Get piece info BEFORE making the move
        const currentPosition = fenToPosition(gameState.fen);
        const movingPiece = currentPosition[move.from];

        // Make the move through our game state
        const result = makeMove(move.from as Square, move.to as Square, move.promotion);

        if (result.success) {
          // Trigger animation
          if (movingPiece) {
            animateMove(move.from as Square, move.to as Square, movingPiece, result.captured);
          }

          // If in practice mode, advance and play opponent's move
          if (practiceState.isPracticeMode && isPlayerTurn()) {
            advanceToNextMove();
            recordHintUsed();

            // Auto-play opponent's move after delay
            setWaitingForOpponent(true);
            setTimeout(() => {
              const opponentMove = playOpponentMoveAndAdvance();
              if (opponentMove) {
                const currentPosition = fenToPosition(gameState.fen);
                const opponentPiece = currentPosition[opponentMove.from];

                const opponentResult = makeMove(
                  opponentMove.from as Square,
                  opponentMove.to as Square,
                  opponentMove.promotion
                );

                if (opponentResult.success && opponentPiece) {
                  animateMove(
                    opponentMove.from as Square,
                    opponentMove.to as Square,
                    opponentPiece,
                    opponentResult.captured
                  );
                }
              }
              setWaitingForOpponent(false);
            }, 800);
          }

          // Clear selection and hide hint
          setSelectedSquare(null);
          setLegalMoves([]);
          hideHint();
        }
      }
    } catch (error) {
      console.error('Failed to play hint move:', error);
    }
  }, [
    hintState.currentHint,
    gameState.game,
    gameState.fen,
    makeMove,
    animateMove,
    practiceState.isPracticeMode,
    isPlayerTurn,
    advanceToNextMove,
    recordHintUsed,
    playOpponentMoveAndAdvance,
    hideHint
  ]);

  // Get current annotation from lesson
  const getCurrentAnnotation = useCallback((): string | undefined => {
    if (!practiceState.lesson || !practiceState.isPracticeMode) return undefined;

    const moveNum = Math.floor(practiceState.currentLessonMoveIndex / 2) + 1;
    const isWhiteMove = practiceState.currentLessonMoveIndex % 2 === 0;
    const annotation = practiceState.lesson.annotations[moveNum];

    if (annotation) {
      return isWhiteMove ? annotation.white : annotation.black;
    }
    return undefined;
  }, [practiceState]);

  // Auto-reveal subtle hints when it's player's turn in practice mode
  useEffect(() => {
    if (practiceState.isPracticeMode && isPlayerTurn() && !hintState.currentHint) {
      // Auto-reveal subtle hint when it's player's turn and no hint is shown
      const subtleHint = hintsForCurrentMove.find(h => h.level === 'subtle');
      if (subtleHint) {
        revealHint('subtle');
      }
    }
  }, [practiceState.isPracticeMode, practiceState.currentLessonMoveIndex, hintState.currentHint, hintsForCurrentMove, isPlayerTurn, revealHint]);

  // Generate custom square styles for highlighting
  const getCustomSquareStyles = () => {
    const styles: Record<string, React.CSSProperties> = {};

    // Highlight selected square (yellow)
    if (selectedSquare) {
      styles[selectedSquare] = {
        backgroundColor: 'rgba(255, 255, 0, 0.4)',
      };
    }

    // Highlight legal move squares
    legalMoves.forEach((square) => {
      const baseStyle = {
        background:
          'radial-gradient(circle, rgba(0, 0, 0, 0.2) 25%, transparent 25%)',
        borderRadius: '50%',
      };

      // If dragging, make drop zones more prominent
      if (isDragging) {
        styles[square] = {
          ...baseStyle,
          background:
            'radial-gradient(circle, rgba(0, 122, 255, 0.4) 35%, transparent 35%)',
          boxShadow: 'inset 0 0 8px rgba(0, 122, 255, 0.3)',
        };
      } else {
        styles[square] = baseStyle;
      }
    });

    return styles;
  };

  return (
    <>
      {/* HUD Toggle Button */}
      <HudToggle
        isOpen={isHudOpen}
        onClick={() => setIsHudOpen(!isHudOpen)}
      />

      {/* Sidebar Overlay (Desktop only) */}
      {isHudOpen && (
        <div
          className={`${hudStyles.sidebarOverlay} ${isHudOpen ? hudStyles.visible : ''}`}
          onClick={() => setIsHudOpen(false)}
        />
      )}

      {/* Main Grid Layout */}
      <AppGrid isBoardMaximized={isBoardMaximized}>
        {/* Mission HUD Sidebar */}
        <MissionHud isOpen={isHudOpen} isCompact={isHudCompact}>
          <HudTimer
            timeRemaining={timer[timer.activePlayer]}
            activePlayer={timer.activePlayer}
            isCompact={isHudCompact}
          />
          <HudMaterial
            capturedPieces={capturedPieces}
            materialScore={materialScore}
            isCompact={isHudCompact}
          />
          <HudProgress
            current={gameState.moveHistory.length}
            total={practiceState.isPracticeMode ? totalPlayerMoves * 2 : 50}
            label={practiceState.isPracticeMode ? "Lesson Progress" : "Game Progress"}
            isCompact={isHudCompact}
          />
          <HudStory
            title={practiceState.isPracticeMode && practiceState.lesson
              ? practiceState.lesson.metadata.title
              : "Free Play"}
            description={practiceState.isPracticeMode && practiceState.lesson
              ? practiceState.lesson.metadata.description
              : "Play a casual game of chess"}
            isCompact={isHudCompact}
          />

          {/* Action Buttons Section */}
          <div className={hudStyles.hudActions}>
            {/* Status Widget */}
            <div className={hudStyles.statusWidget}>
              <p className={hudStyles.statusMessage}>{getStatusMessage()}</p>
              <p className={hudStyles.movesCount}>Moves: {gameState.moveHistory.length}</p>
            </div>

            <GameSettings
              onApplySettings={handleApplySettings}
              currentTime={timer.white}
            />

            <GameExport
              separatedMoves={separatedMoves}
              onImport={handleImportLesson}
            />

            {!isReplayMode && gameState.moveHistory.length > 0 && (
              <button
                className={hudStyles.actionButton}
                onClick={() => setIsReplayMode(true)}
              >
                🎬 Replay Moves
              </button>
            )}

            <button
              className={hudStyles.actionButton}
              onClick={resetGame}
            >
              🔄 Reset Game
            </button>

            <button
              className={hudStyles.actionButton}
              onClick={() => setIsBoardMaximized(!isBoardMaximized)}
            >
              {isBoardMaximized ? '⊟ Restore' : '⊡ Maximize'}
            </button>
          </div>
        </MissionHud>

        {/* Main Board Area */}
        <div className={styles.chessBoard}>
          {/* Main Game Layout - Clean Single Column */}
          <div className={styles.gameLayout}>
            <div className={styles.mainArea}>
              {/* Replay Controls */}
              {isReplayMode && !practiceState.isPracticeMode && (
                <MoveReplayControls
                  separatedMoves={separatedMoves}
                  currentMoveIndex={replayState.currentMoveIndex}
                  totalMoves={replayState.totalMoves}
                  isPlaying={replayState.isPlaying}
                  playbackSpeed={replayState.playbackSpeed}
                  onGoToStart={goToStart}
                  onGoToPrevious={goToPrevious}
                  onPlay={play}
                  onPause={pause}
                  onGoToNext={goToNext}
                  onGoToEnd={goToEnd}
                  onSpeedChange={setPlaybackSpeed}
                  onExitReplay={() => {
                    exitReplay();
                    setIsReplayMode(false);
                  }}
                />
              )}

              {/* Chess Board - Large and Prominent */}
              <div className={`${styles.boardContainer} ${isDragging ? styles.isDragging : ''}`}>
                <CustomChessBoard
                  position={isReplayMode ? replayGame.fen() : gameState.fen}
                  orientation={
                    practiceState.isPracticeMode && practiceState.playerColor
                      ? (practiceState.playerColor === 'w' ? 'white' : 'black')
                      : 'white'
                  }
                  draggable={!gameState.isGameOver && !isReplayMode && !waitingForOpponent}
                  showNotation={true}
                  customSquareStyles={getCustomSquareStyles()}
                  animationData={animationState.currentAnimation}
                  onAnimationComplete={() => {
                    // Animation finished
                  }}
                  onSquareClick={(square) => !isReplayMode && onSquareClick(square as Square)}
                  onMouseoverSquare={(square, piece) => handleMouseoverSquare(square as Square, piece)}
                  onMouseoutSquare={() => handleMouseoutSquare()}
                  onPieceDragStart={(source, piece) => {
                    if (isReplayMode || waitingForOpponent) return false;
                    const pieceColor = piece[0] === 'w' ? 'w' : 'b';
                    if (pieceColor !== gameState.turn) return false;
                    onPieceDragBegin(piece, source as Square);
                  }}
                  onPieceDrop={(source, target, _piece) => {
                    if (source === target) {
                      return 'snapback';
                    }
                    const result = onPieceDrop(source as Square, target as Square);
                    return result ? undefined : 'snapback';
                  }}
                />
              </div>
            </div>
          </div>

      {/* Game Over Message */}
      {gameState.isGameOver && (
        <div className={styles.gameOver}>
          <h3>Game Over!</h3>
          <p>{getStatusMessage()}</p>
          <button onClick={resetGame} className={`btn-accent ${styles.playAgainButton}`}>
            Play Again
          </button>
        </div>
      )}

      {/* Move History */}
      {gameState.moveHistory.length > 0 && (
        <div className={styles.moveHistory}>
          <h3>Move History</h3>
          <div className={styles.historyColumns}>
            {/* White's moves */}
            <div className={styles.moveColumn}>
              <h4>White</h4>
              {separatedMoves.white.map((move, index) => (
                <div
                  key={index}
                  className={`${styles.moveItem} ${
                    isReplayMode && replayState.currentMoveIndex === index * 2
                      ? styles.currentMove
                      : ''
                  }`}
                  onClick={() => isReplayMode && goToMove(index * 2)}
                  style={{ cursor: isReplayMode ? 'pointer' : 'default' }}
                >
                  {move.moveNumber}. {move.san}
                </div>
              ))}
            </div>

            {/* Black's moves */}
            <div className={styles.moveColumn}>
              <h4>Black</h4>
              {separatedMoves.black.map((move, index) => (
                <div
                  key={index}
                  className={`${styles.moveItem} ${
                    isReplayMode && replayState.currentMoveIndex === index * 2 + 1
                      ? styles.currentMove
                      : ''
                  }`}
                  onClick={() => isReplayMode && goToMove(index * 2 + 1)}
                  style={{ cursor: isReplayMode ? 'pointer' : 'default' }}
                >
                  {move.moveNumber}. {move.san}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

        </div>
      </AppGrid>

      {/* Modals and Overlays */}
      {/* Immersive Hint Modal */}
      <HintModal
        isOpen={!!hintState.currentHint}
        hint={hintState.currentHint}
        onClose={hideHint}
        onGetNextHint={getNextHint}
        onPlayHint={handlePlayHint}
        hintsRemaining={hintsForCurrentMove.length > 0}
      />

      {isMobile && practiceState.isPracticeMode && (
        <LessonDrawer
          isOpen={isLessonDrawerOpen}
          onClose={() => setIsLessonDrawerOpen(false)}
        >
          <LessonPanel
            isPracticeMode={practiceState.isPracticeMode}
            currentPlayerMoveNumber={currentPlayerMoveNumber}
            totalPlayerMoves={totalPlayerMoves}
            mistakes={practiceState.mistakes}
            hintsUsed={practiceState.hintsUsed}
            accuracy={accuracy}
            hint={hintState.currentHint}
            hintsRemaining={hintsForCurrentMove.length > 0}
            annotation={getCurrentAnnotation()}
            onGetNextHint={handleGetHint}
            onHideHint={hideHint}
            onShowAnswer={handleShowAnswer}
            isMobile={true}
          />
        </LessonDrawer>
      )}

      {showColorSelection && pendingLesson && (
        <ColorSelectionModal
          onSelectColor={handleColorSelection}
          lessonTitle={pendingLesson.metadata.title}
        />
      )}

      {moveFeedback.isCorrect !== null && (
        <MoveFeedback
          isCorrect={moveFeedback.isCorrect}
          message={moveFeedback.message}
          onDismiss={() => setMoveFeedback({ isCorrect: null })}
          autoDismiss={true}
          dismissDelay={2000}
        />
      )}

      {practiceState.isPracticeMode && practiceState.isComplete && practiceState.lesson && (
        <LessonCompletionModal
          lessonTitle={practiceState.lesson.metadata.title}
          accuracy={accuracy}
          totalMoves={totalPlayerMoves}
          mistakes={practiceState.mistakes}
          hintsUsed={practiceState.hintsUsed}
          onTryAgain={handleTryAgain}
          onExit={handleExitPractice}
        />
      )}

      {/* Floating Hint Button */}
      <FloatingHintButton
        onClick={handleGetHint}
        hintsAvailable={hintsForCurrentMove.length > 0 && isPlayerTurn() && !waitingForOpponent}
        isPracticeMode={practiceState.isPracticeMode}
      />

      {/* Floating Play Button */}
      <FloatingPlayButton
        onClick={handlePlayHint}
        disabled={!hintState.currentHint?.bestMove || !isPlayerTurn() || waitingForOpponent}
        isPlaying={animationState.isAnimating}
      />
    </>
  );
};

export default ChessBoard;
