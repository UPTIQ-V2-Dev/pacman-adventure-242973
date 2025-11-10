import React, { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { GameBoard } from '../components/game/GameBoard';
import { ScoreBoard } from '../components/game/ScoreBoard';
import { GameControls } from '../components/game/GameControls';
import { PauseMenu } from '../components/game/PauseMenu';
import { GameOverModal } from '../components/game/GameOverModal';
import { useGameState } from '../hooks/useGameState';
import { GameState, Direction } from '../types/game';
import { useMobile } from '../hooks/use-mobile';

export const GamePage: React.FC = () => {
  const navigate = useNavigate();
  const isMobile = useMobile();
  const {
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
  } = useGameState();

  // Keyboard controls
  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    if (gameState !== GameState.PLAYING && gameState !== GameState.PAUSED) return;

    switch (event.key.toLowerCase()) {
      case 'arrowup':
      case 'w':
        event.preventDefault();
        changePacmanDirection(Direction.UP);
        break;
      case 'arrowdown':
      case 's':
        event.preventDefault();
        changePacmanDirection(Direction.DOWN);
        break;
      case 'arrowleft':
      case 'a':
        event.preventDefault();
        changePacmanDirection(Direction.LEFT);
        break;
      case 'arrowright':
      case 'd':
        event.preventDefault();
        changePacmanDirection(Direction.RIGHT);
        break;
      case ' ':
        event.preventDefault();
        pauseGame();
        break;
      case 'escape':
        event.preventDefault();
        if (gameState === GameState.PLAYING) {
          pauseGame();
        } else if (gameState === GameState.PAUSED) {
          navigate('/');
        }
        break;
    }
  }, [gameState, changePacmanDirection, pauseGame, navigate]);

  // Game loop
  useEffect(() => {
    if (gameState !== GameState.PLAYING) return;

    const gameLoop = setInterval(() => {
      movePacman();
      updatePowerPelletTimer();
      
      // Check win condition
      if (dots.length === 0) {
        setGameState(GameState.WIN);
      }
      
      // Check game over condition
      if (pacman.lives <= 0) {
        gameOver();
      }
    }, 150); // Game speed

    return () => clearInterval(gameLoop);
  }, [gameState, movePacman, updatePowerPelletTimer, dots.length, pacman.lives, gameOver, setGameState]);

  // Keyboard event listeners
  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  // Auto-start game if coming from menu
  useEffect(() => {
    if (gameState === GameState.MENU) {
      startGame();
    }
  }, [gameState, startGame]);

  const handleMainMenu = () => {
    navigate('/');
  };

  const handleRestart = () => {
    resetGame();
    setGameState(GameState.PLAYING);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <ScoreBoard stats={gameStats} powerPelletTimer={pacman.powerPelletTimer} />
        
        <div className="flex flex-col lg:flex-row gap-4 items-start justify-center">
          <div className="flex-shrink-0">
            <GameBoard
              pacmanPosition={pacman.position}
              pacmanDirection={pacman.direction}
              ghosts={ghosts}
              dots={dots}
              powerPellets={powerPellets}
              powerPelletActive={pacman.powerPelletActive}
            />
          </div>
          
          {isMobile && (
            <div className="flex flex-col items-center gap-4">
              <GameControls 
                onDirectionChange={changePacmanDirection}
                className="lg:hidden"
              />
              
              <div className="text-center text-white text-sm">
                <p>Use the arrows to move Pacman</p>
                <p>Collect all dots to win!</p>
                <p>Avoid the ghosts!</p>
              </div>
            </div>
          )}
          
          {!isMobile && (
            <div className="text-center text-white text-sm max-w-xs">
              <h3 className="font-bold mb-2">How to Play</h3>
              <p className="mb-1">Use Arrow Keys or WASD to move</p>
              <p className="mb-1">Collect all dots to win</p>
              <p className="mb-1">Eat power pellets to chase ghosts</p>
              <p className="mb-1">Press SPACE to pause</p>
              <p className="mb-1">Press ESC for menu</p>
            </div>
          )}
        </div>
      </div>

      {/* Pause Menu */}
      {gameState === GameState.PAUSED && (
        <PauseMenu onResume={pauseGame} onMainMenu={handleMainMenu} />
      )}

      {/* Game Over Modal */}
      {gameState === GameState.GAME_OVER && (
        <GameOverModal
          score={gameStats.score}
          level={gameStats.level}
          onRestart={handleRestart}
          onMainMenu={handleMainMenu}
        />
      )}

      {/* Win Modal - reuse GameOverModal with different title */}
      {gameState === GameState.WIN && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
          <div className="bg-green-600 border-4 border-yellow-400 text-white p-8 rounded-lg text-center max-w-md">
            <h2 className="text-3xl font-bold text-yellow-400 mb-4">LEVEL COMPLETE!</h2>
            <p className="text-xl mb-2">Score: <span className="text-yellow-300 font-bold">{gameStats.score.toLocaleString()}</span></p>
            <p className="text-xl mb-6">Level: <span className="text-yellow-300 font-bold">{gameStats.level}</span></p>
            
            <div className="space-y-4">
              <button
                onClick={handleRestart}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg py-3 px-6 rounded-lg transition-colors"
              >
                Next Level
              </button>
              <button
                onClick={handleMainMenu}
                className="w-full border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-green-600 text-lg py-3 px-6 rounded-lg transition-colors"
              >
                Main Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};