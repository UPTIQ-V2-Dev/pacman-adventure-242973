import React from 'react';
import { Play, Home } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';

interface PauseMenuProps {
  onResume: () => void;
  onMainMenu: () => void;
}

export const PauseMenu: React.FC<PauseMenuProps> = ({ onResume, onMainMenu }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
      <Card className="w-80 bg-yellow-400 border-4 border-blue-600">
        <CardContent className="p-6 text-center">
          <h2 className="text-2xl font-bold text-blue-900 mb-6">GAME PAUSED</h2>
          
          <div className="space-y-4">
            <Button
              onClick={onResume}
              className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-3"
            >
              <Play className="w-5 h-5 mr-2" />
              Resume Game
            </Button>
            
            <Button
              onClick={onMainMenu}
              variant="outline"
              className="w-full border-blue-600 text-blue-600 hover:bg-blue-100 text-lg py-3"
            >
              <Home className="w-5 h-5 mr-2" />
              Main Menu
            </Button>
          </div>
          
          <div className="mt-6 text-sm text-blue-700">
            <p>Controls:</p>
            <p>Arrow Keys or WASD to move</p>
            <p>SPACE to pause</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};