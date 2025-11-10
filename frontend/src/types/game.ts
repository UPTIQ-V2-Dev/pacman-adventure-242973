export interface Position {
  x: number;
  y: number;
}

export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT'
}

export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER',
  WIN = 'WIN'
}

export enum CellType {
  EMPTY = 0,
  WALL = 1,
  DOT = 2,
  POWER_PELLET = 3,
  GHOST_SPAWN = 4
}

export enum GhostState {
  CHASE = 'CHASE',
  SCATTER = 'SCATTER',
  FRIGHTENED = 'FRIGHTENED',
  EATEN = 'EATEN'
}

export interface Pacman {
  position: Position;
  direction: Direction;
  nextDirection: Direction | null;
  lives: number;
  score: number;
  powerPelletActive: boolean;
  powerPelletTimer: number;
}

export interface Ghost {
  id: string;
  position: Position;
  direction: Direction;
  state: GhostState;
  color: string;
  targetPosition: Position;
  speed: number;
  respawnTimer?: number;
}

export interface GameBoard {
  width: number;
  height: number;
  cells: CellType[][];
  dots: Position[];
  powerPellets: Position[];
  walls: Position[];
}

export interface GameStats {
  level: number;
  score: number;
  lives: number;
  dotsEaten: number;
  totalDots: number;
  ghostsEaten: number;
  powerPelletsEaten: number;
}

export interface GameConfig {
  boardWidth: number;
  boardHeight: number;
  pacmanSpeed: number;
  ghostSpeed: number;
  frightenenedSpeed: number;
  powerPelletDuration: number;
  pointValues: {
    dot: number;
    powerPellet: number;
    ghost: number;
    bonus: number;
  };
  initialLives: number;
}

export interface HighScore {
  id: string;
  playerName: string;
  score: number;
  level: number;
  date: string;
}