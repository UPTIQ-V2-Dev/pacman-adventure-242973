import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Volume2, VolumeX, Monitor, Smartphone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Switch } from '../components/ui/switch';
import { Slider } from '../components/ui/slider';

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const [soundEnabled, setSoundEnabled] = React.useState(true);
  const [musicVolume, setMusicVolume] = React.useState([70]);
  const [sfxVolume, setSfxVolume] = React.useState([80]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <Card className="bg-yellow-400 border-4 border-blue-600 shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-bold text-blue-900 mb-2">
              SETTINGS
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-6 space-y-6">
            {/* Sound Settings */}
            <div className="bg-white rounded-lg p-4 border-2 border-blue-600">
              <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                {soundEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
                Sound Settings
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-blue-800 font-semibold">Enable Sound</label>
                  <Switch
                    checked={soundEnabled}
                    onCheckedChange={setSoundEnabled}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-blue-800 font-semibold">Music Volume</label>
                  <Slider
                    value={musicVolume}
                    onValueChange={setMusicVolume}
                    max={100}
                    step={10}
                    disabled={!soundEnabled}
                    className="w-full"
                  />
                  <div className="text-sm text-blue-600">{musicVolume[0]}%</div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-blue-800 font-semibold">Sound Effects Volume</label>
                  <Slider
                    value={sfxVolume}
                    onValueChange={setSfxVolume}
                    max={100}
                    step={10}
                    disabled={!soundEnabled}
                    className="w-full"
                  />
                  <div className="text-sm text-blue-600">{sfxVolume[0]}%</div>
                </div>
              </div>
            </div>

            {/* Controls Info */}
            <div className="bg-white rounded-lg p-4 border-2 border-blue-600">
              <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                <Monitor className="w-6 h-6" />
                Controls
              </h3>
              
              <div className="space-y-2 text-blue-800">
                <div className="flex justify-between">
                  <span className="font-semibold">Move:</span>
                  <span>Arrow Keys or WASD</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Pause:</span>
                  <span>Space Bar</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Menu:</span>
                  <span>Escape Key</span>
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-blue-50 rounded-lg flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-blue-600" />
                <span className="text-sm text-blue-800">Touch controls available on mobile devices</span>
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