import React from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Direction } from '../../types/game';

interface GameControlsProps {
  onDirectionChange: (direction: Direction) => void;
  className?: string;
}

export const GameControls: React.FC<GameControlsProps> = ({ 
  onDirectionChange,
  className = ''
}) => {
  const handleDirectionClick = (direction: Direction) => {
    onDirectionChange(direction);
  };

  return (
    <div className={`grid grid-cols-3 gap-2 w-40 ${className}`}>
      {/* Top row */}
      <div></div>
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleDirectionClick(Direction.UP)}
        className="aspect-square p-0"
      >
        <ArrowUp className="w-6 h-6" />
      </Button>
      <div></div>
      
      {/* Middle row */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleDirectionClick(Direction.LEFT)}
        className="aspect-square p-0"
      >
        <ArrowLeft className="w-6 h-6" />
      </Button>
      <div></div>
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleDirectionClick(Direction.RIGHT)}
        className="aspect-square p-0"
      >
        <ArrowRight className="w-6 h-6" />
      </Button>
      
      {/* Bottom row */}
      <div></div>
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleDirectionClick(Direction.DOWN)}
        className="aspect-square p-0"
      >
        <ArrowDown className="w-6 h-6" />
      </Button>
      <div></div>
    </div>
  );
};