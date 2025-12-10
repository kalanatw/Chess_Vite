/**
 * Converts chess square notation (e.g., "e4") to pixel coordinates
 */
export function squareToPixelCoordinates(
  square: string,
  boardSize: number,
  orientation: 'white' | 'black'
): { x: number; y: number } {
  const file = square.charCodeAt(0) - 97; // 'a' = 0, 'b' = 1, etc.
  const rank = parseInt(square[1]) - 1;   // '1' = 0, '2' = 1, etc.

  const squareSize = boardSize / 8;

  // Adjust for board orientation
  const visualFile = orientation === 'white' ? file : 7 - file;
  const visualRank = orientation === 'white' ? 7 - rank : rank;

  return {
    x: visualFile * squareSize + squareSize / 2, // Center of square
    y: visualRank * squareSize + squareSize / 2
  };
}

/**
 * Generates an arc path for knight moves
 */
export function generateArcPath(
  from: { x: number; y: number },
  to: { x: number; y: number },
  arcHeight: number
): { x: number; y: number }[] {
  const steps = 20;
  const path: { x: number; y: number }[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;

    // Linear interpolation for x
    const x = from.x + (to.x - from.x) * t;

    // Parabolic arc for y
    const arcProgress = Math.sin(t * Math.PI); // 0 -> 1 -> 0
    const y = from.y + (to.y - from.y) * t - arcHeight * arcProgress;

    path.push({ x, y });
  }

  return path;
}

/**
 * Calculates distance between two squares
 */
export function calculateDistance(
  from: string,
  to: string
): number {
  const fromFile = from.charCodeAt(0) - 97;
  const fromRank = parseInt(from[1]) - 1;
  const toFile = to.charCodeAt(0) - 97;
  const toRank = parseInt(to[1]) - 1;

  const dx = toFile - fromFile;
  const dy = toRank - fromRank;

  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Generates random number between min and max
 */
export function random(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/**
 * Checks if device is mobile
 */
export function isMobileDevice(): boolean {
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
         window.innerWidth < 768;
}
