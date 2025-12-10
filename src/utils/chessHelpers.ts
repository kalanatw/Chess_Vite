// Chess board utility functions

export interface PositionObject {
  [square: string]: string; // e.g., { e4: 'wP', g8: 'bN' }
}

/**
 * Converts FEN string to Position Object
 * @param fen - Full FEN string (only board part will be used)
 * @returns Position object with square-to-piece mapping
 */
export function fenToPosition(fen: string): PositionObject {
  const position: PositionObject = {};
  const rows = fen.split(' ')[0].split('/'); // Only parse board part of FEN

  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  rows.forEach((row, rankIndex) => {
    const rank = 8 - rankIndex; // FEN starts from rank 8
    let fileIndex = 0;

    for (const char of row) {
      if (char >= '1' && char <= '8') {
        // Empty squares (number indicates count)
        fileIndex += parseInt(char, 10);
      } else {
        // Piece
        const file = files[fileIndex];
        const square = file + rank;
        const color = char === char.toUpperCase() ? 'w' : 'b';
        const piece = color + char.toUpperCase();
        position[square] = piece;
        fileIndex++;
      }
    }
  });

  return position;
}

/**
 * Determines if a square is light or dark colored
 * @param square - Square notation (e.g., 'e4')
 * @returns 'light' or 'dark'
 */
export function getSquareColor(square: string): 'light' | 'dark' {
  const file = square.charCodeAt(0) - 97; // a=0, b=1, ..., h=7
  const rank = parseInt(square[1], 10);
  return (file + rank) % 2 === 0 ? 'dark' : 'light';
}

/**
 * Generates array of all squares based on board orientation
 * @param orientation - 'white' for white on bottom, 'black' for black on bottom
 * @returns Array of 64 squares in display order
 */
export function generateSquares(orientation: 'white' | 'black'): string[] {
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

  const squares: string[] = [];

  if (orientation === 'white') {
    // White on bottom: ranks 8-1 (top to bottom), files a-h (left to right)
    for (const rank of ranks) {
      for (const file of files) {
        squares.push(file + rank);
      }
    }
  } else {
    // Black on bottom: ranks 1-8 (top to bottom), files h-a (left to right)
    const reversedRanks = [...ranks].reverse();
    const reversedFiles = [...files].reverse();
    for (const rank of reversedRanks) {
      for (const file of reversedFiles) {
        squares.push(file + rank);
      }
    }
  }

  return squares;
}

/**
 * Gets Unicode chess symbol for a piece code
 * @param piece - Piece code (e.g., 'wK', 'bP')
 * @returns Unicode chess symbol
 */
export function getPieceSymbol(piece: string): string {
  const symbols: Record<string, string> = {
    wK: '♔', // White King
    wQ: '♕', // White Queen
    wR: '♖', // White Rook
    wB: '♗', // White Bishop
    wN: '♘', // White Knight
    wP: '♙', // White Pawn
    bK: '♚', // Black King
    bQ: '♛', // Black Queen
    bR: '♜', // Black Rook
    bB: '♝', // Black Bishop
    bN: '♞', // Black Knight
    bP: '♟', // Black Pawn
  };
  return symbols[piece] || '';
}
