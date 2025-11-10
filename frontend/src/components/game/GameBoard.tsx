import React from 'react';
import { Position, Direction, Ghost, CellType } from '../../types/game';
import { MAZE_LAYOUT } from '../../data/gameConfig';
import { positionsEqual } from '../../utils/gameUtils';

interface GameBoardProps {
  pacmanPosition: Position;
  pacmanDirection: Direction;
  ghosts: Ghost[];
  dots: Position[];
  powerPellets: Position[];
  powerPelletActive: boolean;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  pacmanPosition,
  pacmanDirection,
  ghosts,
  dots,
  powerPellets,
  powerPelletActive
}) => {
  const renderCell = (x: number, y: number) => {
    const position = { x, y };
    const cellType = MAZE_LAYOUT[y][x];
    const isPacmanHere = positionsEqual(pacmanPosition, position);
    const ghostHere = ghosts.find(ghost => positionsEqual(ghost.position, position));
    const hasDot = dots.some(dot => positionsEqual(dot, position));
    const hasPowerPellet = powerPellets.some(pellet => positionsEqual(pellet, position));

    let cellClass = 'w-6 h-6 relative flex items-center justify-center ';

    // Base cell styling
    if (cellType === CellType.WALL) {
      cellClass += 'bg-blue-600 border border-blue-400';
    } else {
      cellClass += 'bg-black';
    }

    return (
      <div key={`${x}-${y}`} className={cellClass}>
        {/* Render dot */}
        {hasDot && (
          <div className="w-1 h-1 bg-yellow-300 rounded-full absolute" />
        )}
        
        {/* Render power pellet */}
        {hasPowerPellet && (
          <div className={`w-3 h-3 bg-yellow-300 rounded-full absolute ${powerPelletActive ? 'animate-pulse' : ''}`} />
        )}
        
        {/* Render Pacman */}
        {isPacmanHere && (
          <div 
            className={`w-4 h-4 bg-yellow-400 rounded-full absolute z-20 transition-transform duration-100 ${
              pacmanDirection === Direction.LEFT ? 'rotate-180' :
              pacmanDirection === Direction.UP ? '-rotate-90' :
              pacmanDirection === Direction.DOWN ? 'rotate-90' : ''
            }`}
            style={{
              clipPath: pacmanDirection === Direction.RIGHT ? 'polygon(20% 0%, 100% 50%, 20% 100%)' :
                       pacmanDirection === Direction.LEFT ? 'polygon(80% 0%, 0% 50%, 80% 100%)' :
                       pacmanDirection === Direction.UP ? 'polygon(0% 80%, 50% 0%, 100% 80%)' :
                       'polygon(0% 20%, 50% 100%, 100% 20%)'
            }}
          />
        )}
        
        {/* Render Ghost */}
        {ghostHere && (
          <div 
            className={`w-4 h-4 rounded-t-full absolute z-10 transition-all duration-200 ${
              ghostHere.state === 'FRIGHTENED' ? 'bg-blue-500 animate-pulse' : ''
            }`}
            style={{
              backgroundColor: ghostHere.state === 'FRIGHTENED' ? '#3B82F6' : ghostHere.color,
              clipPath: 'polygon(0% 0%, 100% 0%, 100% 75%, 87.5% 100%, 75% 75%, 62.5% 100%, 50% 75%, 37.5% 100%, 25% 75%, 12.5% 100%, 0% 75%)'
            }}
          />
        )}
      </div>
    );
  };

  return (
    <div className="inline-block border-2 border-blue-500 bg-black p-1">
      <div className="grid gap-0" style={{ gridTemplateColumns: `repeat(${MAZE_LAYOUT[0].length}, 1fr)` }}>
        {MAZE_LAYOUT.map((row, y) =>
          row.map((_, x) => renderCell(x, y))
        )}
      </div>
    </div>
  );
};