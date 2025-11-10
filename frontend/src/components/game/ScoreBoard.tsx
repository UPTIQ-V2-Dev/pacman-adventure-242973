import React from 'react';
import { Heart } from 'lucide-react';
import { GameStats } from '../../types/game';

interface ScoreBoardProps {
  stats: GameStats;
  powerPelletTimer: number;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ stats, powerPelletTimer }) => {
  return (
    <div className="bg-black text-yellow-400 p-4 rounded-lg border-2 border-yellow-400 mb-4">
      <div className="flex justify-between items-center mb-2">
        <div className="text-xl font-bold">
          SCORE: {stats.score.toLocaleString()}
        </div>
        <div className="text-lg">
          LEVEL: {stats.level}
        </div>
      </div>
      
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <span>LIVES:</span>
          <div className="flex gap-1">
            {Array.from({ length: stats.lives }, (_, i) => (
              <Heart key={i} className="w-5 h-5 fill-red-500 text-red-500" />
            ))}
          </div>
        </div>
        
        <div className="text-sm">
          DOTS: {stats.dotsEaten} / {stats.totalDots}
        </div>
      </div>
      
      {powerPelletTimer > 0 && (
        <div className="text-center">
          <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm animate-pulse">
            POWER PELLET: {Math.ceil(powerPelletTimer / 1000)}s
          </div>
        </div>
      )}
    </div>
  );
};