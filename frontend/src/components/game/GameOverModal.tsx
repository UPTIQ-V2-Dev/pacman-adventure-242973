import React from 'react';
import { RotateCcw, Home } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface GameOverModalProps {
  score: number;
  level: number;
  onRestart: () => void;
  onMainMenu: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({ 
  score, 
  level, 
  onRestart, 
  onMainMenu 
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
      <Card className="w-96 bg-red-600 border-4 border-yellow-400 text-white">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-yellow-400 mb-2">
            GAME OVER
          </CardTitle>
          <div className="text-xl">
            <p>Final Score: <span className="text-yellow-300 font-bold">{score.toLocaleString()}</span></p>
            <p>Level Reached: <span className="text-yellow-300 font-bold">{level}</span></p>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <Button
            onClick={onRestart}
            className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-3"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Play Again
          </Button>
          
          <Button
            onClick={onMainMenu}
            variant="outline"
            className="w-full border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-red-600 text-lg py-3"
          >
            <Home className="w-5 h-5 mr-2" />
            Main Menu
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};