import { useState, useCallback, useEffect } from 'react';
import { 
  GameState, 
  Pacman, 
  Ghost, 
  Direction, 
  GhostState, 
  Position, 
  GameStats 
} from '../types/game';
import { 
  INITIAL_PACMAN_POSITION, 
  GHOST_SPAWN_POSITIONS, 
  GHOST_COLORS, 
  GHOST_NAMES,
  GAME_CONFIG 
} from '../data/gameConfig';
import { 
  getNextPosition, 
  isValidMove, 
  wrapPosition, 
  getCellType, 
  CellType,
  getAllDots,
  getAllPowerPellets,
  positionsEqual 
} from '../utils/gameUtils';

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [pacman, setPacman] = useState<Pacman>({
    position: INITIAL_PACMAN_POSITION,
    direction: Direction.RIGHT,
    nextDirection: null,
    lives: GAME_CONFIG.initialLives,
    score: 0,
    powerPelletActive: false,
    powerPelletTimer: 0
  });

  const [ghosts, setGhosts] = useState<Ghost[]>(
    GHOST_SPAWN_POSITIONS.map((pos, index) => ({
      id: GHOST_NAMES[index],
      position: pos,
      direction: Direction.UP,
      state: GhostState.SCATTER,
      color: GHOST_COLORS[index],
      targetPosition: pos,
      speed: GAME_CONFIG.ghostSpeed
    }))
  );

  const [dots, setDots] = useState<Position[]>(getAllDots());
  const [powerPellets, setPowerPellets] = useState<Position[]>(getAllPowerPellets());
  const [level, setLevel] = useState(1);

  const resetGame = useCallback(() => {
    setPacman({
      position: INITIAL_PACMAN_POSITION,
      direction: Direction.RIGHT,
      nextDirection: null,
      lives: GAME_CONFIG.initialLives,
      score: 0,
      powerPelletActive: false,
      powerPelletTimer: 0
    });

    setGhosts(
      GHOST_SPAWN_POSITIONS.map((pos, index) => ({
        id: GHOST_NAMES[index],
        position: pos,
        direction: Direction.UP,
        state: GhostState.SCATTER,
        color: GHOST_COLORS[index],
        targetPosition: pos,
        speed: GAME_CONFIG.ghostSpeed
      }))
    );

    setDots(getAllDots());
    setPowerPellets(getAllPowerPellets());
    setLevel(1);
  }, []);

  const startGame = useCallback(() => {
    resetGame();
    setGameState(GameState.PLAYING);
  }, [resetGame]);

  const pauseGame = useCallback(() => {
    if (gameState === GameState.PLAYING) {
      setGameState(GameState.PAUSED);
    } else if (gameState === GameState.PAUSED) {
      setGameState(GameState.PLAYING);
    }
  }, [gameState]);

  const gameOver = useCallback(() => {
    setGameState(GameState.GAME_OVER);
  }, []);

  const changePacmanDirection = useCallback((direction: Direction) => {
    setPacman(prev => ({ ...prev, nextDirection: direction }));
  }, []);

  const movePacman = useCallback(() => {
    setPacman(prev => {
      let newDirection = prev.direction;
      
      // Try to change direction if requested
      if (prev.nextDirection) {
        const nextPos = getNextPosition(prev.position, prev.nextDirection);
        if (isValidMove(nextPos)) {
          newDirection = prev.nextDirection;
        }
      }
      
      // Move in current direction
      const nextPosition = wrapPosition(getNextPosition(prev.position, newDirection));
      
      if (!isValidMove(nextPosition)) {
        return prev; // Can't move, stay in place
      }

      let newScore = prev.score;
      let newPowerPelletActive = prev.powerPelletActive;
      let newPowerPelletTimer = prev.powerPelletTimer;

      // Check for dot collection
      const cellType = getCellType(nextPosition);
      if (cellType === CellType.DOT) {
        setDots(prevDots => prevDots.filter(dot => !positionsEqual(dot, nextPosition)));
        newScore += GAME_CONFIG.pointValues.dot;
      } else if (cellType === CellType.POWER_PELLET) {
        setPowerPellets(prevPellets => prevPellets.filter(pellet => !positionsEqual(pellet, nextPosition)));
        newScore += GAME_CONFIG.pointValues.powerPellet;
        newPowerPelletActive = true;
        newPowerPelletTimer = GAME_CONFIG.powerPelletDuration;
        
        // Frighten all ghosts
        setGhosts(prevGhosts => 
          prevGhosts.map(ghost => ({
            ...ghost,
            state: GhostState.FRIGHTENED,
            speed: GAME_CONFIG.frightenenedSpeed
          }))
        );
      }

      return {
        ...prev,
        position: nextPosition,
        direction: newDirection,
        nextDirection: prev.nextDirection === newDirection ? null : prev.nextDirection,
        score: newScore,
        powerPelletActive: newPowerPelletActive,
        powerPelletTimer: newPowerPelletTimer
      };
    });
  }, []);

  const updatePowerPelletTimer = useCallback(() => {
    setPacman(prev => {
      if (prev.powerPelletTimer > 0) {
        const newTimer = prev.powerPelletTimer - 16; // 60fps = ~16ms per frame
        if (newTimer <= 0) {
          // Power pellet effect ends
          setGhosts(prevGhosts => 
            prevGhosts.map(ghost => ({
              ...ghost,
              state: ghost.state === GhostState.FRIGHTENED ? GhostState.SCATTER : ghost.state,
              speed: GAME_CONFIG.ghostSpeed
            }))
          );
          return {
            ...prev,
            powerPelletActive: false,
            powerPelletTimer: 0
          };
        }
        return {
          ...prev,
          powerPelletTimer: newTimer
        };
      }
      return prev;
    });
  }, []);

  const gameStats: GameStats = {
    level,
    score: pacman.score,
    lives: pacman.lives,
    dotsEaten: getAllDots().length - dots.length,
    totalDots: getAllDots().length,
    ghostsEaten: 0, // TODO: implement
    powerPelletsEaten: getAllPowerPellets().length - powerPellets.length
  };

  return {
    gameState,
    pacman,
    ghosts,
    dots,
    powerPellets,
    gameStats,
    startGame,
    pauseGame,
    gameOver,
    resetGame,
    changePacmanDirection,
    movePacman,
    updatePowerPelletTimer,
    setGameState
  };
};