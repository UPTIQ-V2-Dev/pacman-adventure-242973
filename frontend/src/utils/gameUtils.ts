import { Position, Direction, CellType } from '../types/game';

// Re-export CellType for convenience
export { CellType };
import { MAZE_LAYOUT } from '../data/gameConfig';

export const getNextPosition = (position: Position, direction: Direction): Position => {
  const { x, y } = position;
  
  switch (direction) {
    case Direction.UP:
      return { x, y: y - 1 };
    case Direction.DOWN:
      return { x, y: y + 1 };
    case Direction.LEFT:
      return { x: x - 1, y };
    case Direction.RIGHT:
      return { x: x + 1, y };
    default:
      return position;
  }
};

export const isValidMove = (position: Position): boolean => {
  const { x, y } = position;
  
  // Handle tunnel (left and right edges)
  if (y === 9 && (x < 0 || x >= MAZE_LAYOUT[0].length)) {
    return true;
  }
  
  // Check bounds
  if (y < 0 || y >= MAZE_LAYOUT.length || x < 0 || x >= MAZE_LAYOUT[0].length) {
    return false;
  }
  
  // Check if cell is not a wall
  return MAZE_LAYOUT[y][x] !== CellType.WALL;
};

export const wrapPosition = (position: Position): Position => {
  let { x, y } = position;
  
  // Handle tunnel wrapping
  if (y === 9) {
    if (x < 0) {
      x = MAZE_LAYOUT[0].length - 1;
    } else if (x >= MAZE_LAYOUT[0].length) {
      x = 0;
    }
  }
  
  return { x, y };
};

export const getCellType = (position: Position): CellType => {
  const { x, y } = position;
  
  if (y < 0 || y >= MAZE_LAYOUT.length || x < 0 || x >= MAZE_LAYOUT[0].length) {
    return CellType.EMPTY;
  }
  
  return MAZE_LAYOUT[y][x];
};

export const getDistance = (pos1: Position, pos2: Position): number => {
  const dx = pos1.x - pos2.x;
  const dy = pos1.y - pos2.y;
  return Math.sqrt(dx * dx + dy * dy);
};

export const isOppositeDirection = (dir1: Direction, dir2: Direction): boolean => {
  const opposites: Record<Direction, Direction> = {
    [Direction.UP]: Direction.DOWN,
    [Direction.DOWN]: Direction.UP,
    [Direction.LEFT]: Direction.RIGHT,
    [Direction.RIGHT]: Direction.LEFT
  };
  
  return opposites[dir1] === dir2;
};

export const getDirectionFromPositions = (from: Position, to: Position): Direction | null => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  
  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0 ? Direction.RIGHT : Direction.LEFT;
  } else if (dy !== 0) {
    return dy > 0 ? Direction.DOWN : Direction.UP;
  }
  
  return null;
};

export const getAllDots = (): Position[] => {
  const dots: Position[] = [];
  
  for (let y = 0; y < MAZE_LAYOUT.length; y++) {
    for (let x = 0; x < MAZE_LAYOUT[y].length; x++) {
      if (MAZE_LAYOUT[y][x] === CellType.DOT) {
        dots.push({ x, y });
      }
    }
  }
  
  return dots;
};

export const getAllPowerPellets = (): Position[] => {
  const powerPellets: Position[] = [];
  
  for (let y = 0; y < MAZE_LAYOUT.length; y++) {
    for (let x = 0; x < MAZE_LAYOUT[y].length; x++) {
      if (MAZE_LAYOUT[y][x] === CellType.POWER_PELLET) {
        powerPellets.push({ x, y });
      }
    }
  }
  
  return powerPellets;
};

export const positionsEqual = (pos1: Position, pos2: Position): boolean => {
  return pos1.x === pos2.x && pos1.y === pos2.y;
};