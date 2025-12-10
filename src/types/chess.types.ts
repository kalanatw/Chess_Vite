import { Chess } from 'chess.js';

export type ChessGame = Chess;

// Define ChessSquare type manually since Square may not be exported from chess.js
export type ChessSquare = string;

export type GameStatus =
  | 'active'
  | 'check'
  | 'checkmate'
  | 'stalemate'
  | 'draw'
  | 'insufficient_material'
  | 'threefold_repetition';

export interface ChessGameState {
  game: ChessGame;
  fen: string;
  turn: 'w' | 'b';
  isCheck: boolean;
  isCheckmate: boolean;
  isDraw: boolean;
  isStalemate: boolean;
  isGameOver: boolean;
  status: GameStatus;
  moveHistory: string[];
}

export interface MoveResult {
  success: boolean;
  from: ChessSquare;
  to: ChessSquare;
  promotion?: string;
  captured?: string;
}

export interface CapturedPieces {
  white: string[];
  black: string[];
}

export interface MaterialScore {
  white: number;
  black: number;
  advantage: number;
  advantageSide: 'white' | 'black' | 'equal';
}

export interface TimerState {
  white: number;
  black: number;
  isRunning: boolean;
  activePlayer: 'white' | 'black';
}

// Enhanced move object with teaching metadata
export interface EnhancedMove {
  moveNumber: number;           // Move number (1, 2, 3, ...)
  color: 'w' | 'b';             // Who made the move
  san: string;                   // Standard algebraic notation (e.g., "Nf3")
  from: string;                  // Source square (e.g., "g1")
  to: string;                    // Destination square (e.g., "f3")
  piece: string;                 // Piece type (p, n, b, r, q, k)
  captured?: string;             // Captured piece (if any)
  promotion?: string;            // Promotion piece (if pawn promoted)
  isCheck?: boolean;             // Move gives check
  isCheckmate?: boolean;         // Move is checkmate
  fen: string;                   // FEN after this move
  timestamp?: number;            // When move was made (for timing analysis)
}

// Separated moves by color
export interface SeparatedMoves {
  white: EnhancedMove[];
  black: EnhancedMove[];
}

// Hint for teaching
export interface MoveHint {
  moveNumber: number;            // Which move this hint applies to
  color: 'w' | 'b';              // Whose move
  level: 'subtle' | 'moderate' | 'explicit';  // Hint strength
  text: string;                  // Hint text (e.g., "Look at the center")
  highlightSquares?: string[];   // Squares to highlight (e.g., ["e4", "d4"])
  bestMove?: string;             // Best move in SAN (e.g., "Nf3")
  alternatives?: string[];       // Alternative good moves
  explanation?: string;          // Why this move is good
}

// Complete game/lesson data
export interface ChessLesson {
  metadata: {
    title: string;               // Lesson name (e.g., "Italian Opening for Beginners")
    author: string;              // Chess master's name
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    description: string;         // What this lesson teaches
    tags: string[];              // e.g., ["opening", "tactics", "endgame"]
    createdAt: string;           // ISO timestamp
    version: string;             // Format version (e.g., "1.0")
  };
  startPosition: string;         // Starting FEN (default: standard starting position)
  moves: SeparatedMoves;         // All moves separated by color
  hints: MoveHint[];             // Hints for teaching
  annotations: {                 // General annotations
    [moveNumber: string]: {
      white?: string;            // Annotation for white's move
      black?: string;            // Annotation for black's move
    };
  };
}
