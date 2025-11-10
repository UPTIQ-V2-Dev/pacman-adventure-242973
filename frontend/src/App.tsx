import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainMenuPage } from './pages/MainMenuPage';
import { GamePage } from './pages/GamePage';
import { HighScoresPage } from './pages/HighScoresPage';
import { SettingsPage } from './pages/SettingsPage';
import { InstructionsPage } from './pages/InstructionsPage';

export const App = () => {
    useEffect(() => {
        document.title = '🎮 Pacman Game - Classic Arcade Experience';
        
        // Add a simple favicon using emoji
        const favicon = document.querySelector("link[rel='icon']") as HTMLLinkElement;
        if (favicon) {
            favicon.href = "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🎮</text></svg>";
        }
    }, []);

    return (
        <BrowserRouter>
            <div className='min-h-screen w-full bg-gray-900'>
                <Routes>
                    <Route path="/" element={<MainMenuPage />} />
                    <Route path="/game" element={<GamePage />} />
                    <Route path="/scores" element={<HighScoresPage />} />
                    <Route path="/settings" element={<SettingsPage />} />
                    <Route path="/instructions" element={<InstructionsPage />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
};
