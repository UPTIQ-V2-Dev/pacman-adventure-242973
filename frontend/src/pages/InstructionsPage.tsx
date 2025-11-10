import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Zap, Target, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

export const InstructionsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <Card className="bg-yellow-400 border-4 border-blue-600 shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-bold text-blue-900 mb-2">
              HOW TO PLAY
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Objective */}
              <div className="bg-white rounded-lg p-4 border-2 border-blue-600">
                <h3 className="text-xl font-bold text-blue-900 mb-3 flex items-center gap-2">
                  <Target className="w-6 h-6" />
                  Objective
                </h3>
                <ul className="text-blue-800 space-y-2">
                  <li>• Collect all the dots in the maze</li>
                  <li>• Avoid the colorful ghosts</li>
                  <li>• Complete each level to advance</li>
                  <li>• Get the highest score possible</li>
                </ul>
              </div>

              {/* Power Pellets */}
              <div className="bg-white rounded-lg p-4 border-2 border-blue-600">
                <h3 className="text-xl font-bold text-blue-900 mb-3 flex items-center gap-2">
                  <Zap className="w-6 h-6" />
                  Power Pellets
                </h3>
                <ul className="text-blue-800 space-y-2">
                  <li>• Large blinking dots in corners</li>
                  <li>• Make ghosts vulnerable for 8 seconds</li>
                  <li>• Chase and eat ghosts for bonus points</li>
                  <li>• Ghosts turn blue when frightened</li>
                </ul>
              </div>

              {/* Controls */}
              <div className="bg-white rounded-lg p-4 border-2 border-blue-600">
                <h3 className="text-xl font-bold text-blue-900 mb-3 flex items-center gap-2">
                  <Shield className="w-6 h-6" />
                  Controls
                </h3>
                <ul className="text-blue-800 space-y-2">
                  <li>• <strong>Arrow Keys</strong> or <strong>WASD</strong> - Move Pacman</li>
                  <li>• <strong>Space Bar</strong> - Pause/Resume game</li>
                  <li>• <strong>Escape</strong> - Return to menu</li>
                  <li>• <strong>Touch Controls</strong> - Available on mobile</li>
                </ul>
              </div>

              {/* Scoring */}
              <div className="bg-white rounded-lg p-4 border-2 border-blue-600">
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  Scoring
                </h3>
                <ul className="text-blue-800 space-y-2">
                  <li>• <strong>Dot:</strong> 10 points</li>
                  <li>• <strong>Power Pellet:</strong> 50 points</li>
                  <li>• <strong>Ghost:</strong> 200 points</li>
                  <li>• <strong>Bonus:</strong> 500 points</li>
                </ul>
              </div>
            </div>

            {/* Game Tips */}
            <div className="bg-black text-yellow-400 rounded-lg p-4 border-2 border-yellow-400">
              <h3 className="text-xl font-bold mb-3 text-center">🎮 Pro Tips</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p>• Plan your route to collect dots efficiently</p>
                  <p>• Use tunnels on sides to escape ghosts</p>
                  <p>• Save power pellets for strategic moments</p>
                </div>
                <div>
                  <p>• Learn ghost movement patterns</p>
                  <p>• Corner turns help avoid collisions</p>
                  <p>• Speed increases with each level</p>
                </div>
              </div>
            </div>
            
            <Button
              onClick={() => navigate('/')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg py-3 font-semibold"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Menu
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};