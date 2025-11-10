import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Trophy, Settings, Info } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

export const MainMenuPage: React.FC = () => {
  const navigate = useNavigate();

  const handleStartGame = () => {
    navigate('/game');
  };

  const handleHighScores = () => {
    navigate('/scores');
  };

  const handleSettings = () => {
    navigate('/settings');
  };

  const handleInstructions = () => {
    navigate('/instructions');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        <Card className="bg-yellow-400 border-4 border-blue-600 shadow-2xl">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-5xl font-bold text-blue-900 mb-2 tracking-wider">
              PACMAN
            </CardTitle>
            <div className="text-blue-800 text-lg font-semibold">
              Classic Arcade Game
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4 p-6">
            <Button
              onClick={handleStartGame}
              className="w-full bg-green-600 hover:bg-green-700 text-white text-xl py-4 font-bold shadow-lg transition-all duration-200 hover:scale-105"
            >
              <Play className="w-6 h-6 mr-3" />
              START GAME
            </Button>
            
            <Button
              onClick={handleHighScores}
              variant="outline"
              className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white text-lg py-3 font-semibold transition-all duration-200 hover:scale-105"
            >
              <Trophy className="w-5 h-5 mr-2" />
              High Scores
            </Button>
            
            <Button
              onClick={handleSettings}
              variant="outline"
              className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white text-lg py-3 font-semibold transition-all duration-200 hover:scale-105"
            >
              <Settings className="w-5 h-5 mr-2" />
              Settings
            </Button>
            
            <Button
              onClick={handleInstructions}
              variant="outline"
              className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white text-lg py-3 font-semibold transition-all duration-200 hover:scale-105"
            >
              <Info className="w-5 h-5 mr-2" />
              How to Play
            </Button>
            
            <div className="text-center mt-6 text-blue-700 text-sm">
              <p>© 2024 Pacman Clone</p>
              <p>Use arrow keys or WASD to move</p>
            </div>
          </CardContent>
        </Card>
        
        {/* Decorative elements */}
        <div className="flex justify-center mt-8 space-x-8 opacity-60">
          <div className="w-8 h-8 bg-yellow-400 rounded-full animate-pulse"></div>
          <div className="w-6 h-6 bg-red-500 rounded-full animate-bounce delay-100" style={{
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 75%, 87.5% 100%, 75% 75%, 62.5% 100%, 50% 75%, 37.5% 100%, 25% 75%, 12.5% 100%, 0% 75%)'
          }}></div>
          <div className="w-6 h-6 bg-pink-400 rounded-full animate-bounce delay-200" style={{
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 75%, 87.5% 100%, 75% 75%, 62.5% 100%, 50% 75%, 37.5% 100%, 25% 75%, 12.5% 100%, 0% 75%)'
          }}></div>
          <div className="w-6 h-6 bg-cyan-400 rounded-full animate-bounce delay-300" style={{
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 75%, 87.5% 100%, 75% 75%, 62.5% 100%, 50% 75%, 37.5% 100%, 25% 75%, 12.5% 100%, 0% 75%)'
          }}></div>
          <div className="w-8 h-8 bg-yellow-400 rounded-full animate-pulse delay-500"></div>
        </div>
      </div>
    </div>
  );
};