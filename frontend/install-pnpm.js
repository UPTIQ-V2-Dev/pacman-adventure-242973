#!/usr/bin/env node

const https = require('https');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('Installing pnpm...');

// Download pnpm executable
const pnpmUrl = 'https://github.com/pnpm/pnpm/releases/latest/download/pnpm-linuxstatic-x64';
const pnpmPath = path.join(__dirname, 'node_modules', '.bin', 'pnpm');

// Create .bin directory if it doesn't exist
const binDir = path.dirname(pnpmPath);
if (!fs.existsSync(binDir)) {
    fs.mkdirSync(binDir, { recursive: true });
}

const file = fs.createWriteStream(pnpmPath);

https.get(pnpmUrl, (response) => {
    response.pipe(file);
    
    file.on('finish', () => {
        file.close();
        console.log('pnpm downloaded successfully');
        
        // Make executable
        fs.chmodSync(pnpmPath, 0o755);
        console.log('pnpm made executable');
        
        // Try to run pnpm install
        try {
            process.env.PATH = `${binDir}:${process.env.PATH}`;
            execSync('pnpm install', { stdio: 'inherit', cwd: __dirname });
            console.log('Dependencies installed successfully!');
        } catch (error) {
            console.error('Error installing dependencies:', error.message);
            console.log('You can now run: ./node_modules/.bin/pnpm install');
        }
    });
    
    file.on('error', (err) => {
        fs.unlink(pnpmPath, () => {}); // Delete the file async
        console.error('Error downloading pnpm:', err.message);
        console.log('Please install pnpm manually: npm install -g pnpm');
    });
}).on('error', (err) => {
    console.error('Error downloading pnpm:', err.message);
    console.log('Please install pnpm manually: npm install -g pnpm');
});