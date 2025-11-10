import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trophy } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

export const HighScoresPage: React.FC = () => {
  const navigate = useNavigate();

  const mockScores = [
    { rank: 1, name: "PACMAN", score: 125430, level: 5 },
    { rank: 2, name: "PLAYER", score: 98750, level: 4 },
    { rank: 3, name: "ARCADE", score: 76540, level: 3 },
    { rank: 4, name: "GHOST", score: 65420, level: 3 },
    { rank: 5, name: "PELLET", score: 54320, level: 2 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <Card className="bg-yellow-400 border-4 border-blue-600 shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-bold text-blue-900 mb-2 flex items-center justify-center gap-3">
              <Trophy className="w-10 h-10" />
              HIGH SCORES
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-6">
            <div className="bg-black text-yellow-400 rounded-lg p-4 mb-6">
              <div className="grid grid-cols-4 gap-4 font-bold text-lg border-b border-yellow-400 pb-2 mb-4">
                <div>RANK</div>
                <div>NAME</div>
                <div>SCORE</div>
                <div>LEVEL</div>
              </div>
              
              {mockScores.map((score) => (
                <div key={score.rank} className="grid grid-cols-4 gap-4 py-2 text-lg">
                  <div className="text-white font-bold">#{score.rank}</div>
                  <div className="text-yellow-300">{score.name}</div>
                  <div className="text-green-400">{score.score.toLocaleString()}</div>
                  <div className="text-cyan-400">{score.level}</div>
                </div>
              ))}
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