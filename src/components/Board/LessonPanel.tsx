import React from 'react';
import type { MoveHint } from '../../types/chess.types';
import LessonProgressBar from './LessonProgressBar';
import HintDisplay from './HintDisplay';
import styles from './LessonPanel.module.scss';

interface LessonPanelProps {
  // From practice state
  isPracticeMode: boolean;
  currentPlayerMoveNumber: number;
  totalPlayerMoves: number;
  mistakes: number;
  hintsUsed: number;
  accuracy: number;

  // From hint system
  hint: MoveHint | null;
  hintsRemaining: boolean;
  annotation?: string;

  // Callbacks
  onGetNextHint: () => void;
  onHideHint: () => void;
  onShowAnswer?: () => void;

  // Layout mode
  isMobile?: boolean; // For mobile-specific styling in drawer
}

const LessonPanel: React.FC<LessonPanelProps> = ({
  isPracticeMode,
  currentPlayerMoveNumber,
  totalPlayerMoves,
  mistakes,
  hintsUsed,
  accuracy,
  hint,
  hintsRemaining,
  annotation,
  onGetNextHint,
  onHideHint,
  onShowAnswer,
  isMobile: _isMobile = false,
}) => {
  if (!isPracticeMode) return null;

  return (
    <div className={styles.lessonPanel}>
      {/* Progress Section */}
      <LessonProgressBar
        currentMove={currentPlayerMoveNumber}
        totalMoves={totalPlayerMoves}
        mistakes={mistakes}
        hintsUsed={hintsUsed}
        accuracy={accuracy}
      />

      {/* Hints & Story Section */}
      <HintDisplay
        hint={hint}
        onGetNextHint={onGetNextHint}
        onHideHint={onHideHint}
        hintsRemaining={hintsRemaining}
        annotation={annotation}
        autoShow={true}
        onShowAnswer={onShowAnswer}
        isPracticeMode={true}
      />
    </div>
  );
};

export default LessonPanel;
