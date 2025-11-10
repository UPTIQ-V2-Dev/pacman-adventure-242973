#!/usr/bin/env node

/**
 * Comprehensive pnpm installation script
 * Tries multiple approaches to ensure pnpm is available
 */

const { execSync, spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');

console.log('🔍 Checking pnpm availability...');

// Check if pnpm is already available
function checkPnpmAvailable() {
  try {
    const result = spawnSync('pnpm', ['--version'], { stdio: 'pipe' });
    if (result.status === 0) {
      console.log('✅ pnpm is already available:', result.stdout.toString().trim());
      return true;
    }
  } catch (error) {
    // pnpm not found
  }
  return false;
}

// Method 1: Try corepack
function tryEnableCorepack() {
  console.log('📦 Attempting to use corepack...');
  try {
    execSync('corepack enable', { stdio: 'inherit' });
    execSync('corepack prepare pnpm@latest --activate', { stdio: 'inherit' });
    
    if (checkPnpmAvailable()) {
      console.log('✅ pnpm enabled via corepack');
      return true;
    }
  } catch (error) {
    console.log('❌ Corepack method failed:', error.message);
  }
  return false;
}

// Method 2: Try npm global install
function tryNpmInstall() {
  console.log('📦 Attempting npm global install...');
  try {
    execSync('npm install -g pnpm', { stdio: 'inherit' });
    
    if (checkPnpmAvailable()) {
      console.log('✅ pnpm installed globally via npm');
      return true;
    }
  } catch (error) {
    console.log('❌ NPM global install failed:', error.message);
  }
  return false;
}

// Method 3: Download pnpm binary directly
function downloadPnpmBinary() {
  console.log('📥 Downloading pnpm binary...');
  
  const platform = os.platform();
  const arch = os.arch();
  
  // Determine the correct binary URL
  let binaryName;
  if (platform === 'linux' && arch === 'x64') {
    binaryName = 'pnpm-linuxstatic-x64';
  } else if (platform === 'darwin' && arch === 'x64') {
    binaryName = 'pnpm-macos-x64';
  } else if (platform === 'darwin' && arch === 'arm64') {
    binaryName = 'pnpm-macos-arm64';
  } else if (platform === 'win32') {
    binaryName = 'pnpm-win-x64.exe';
  } else {
    console.log('❌ Unsupported platform/architecture');
    return false;
  }
  
  const url = `https://github.com/pnpm/pnpm/releases/latest/download/${binaryName}`;
  const binDir = path.join(__dirname, 'node_modules', '.bin');
  const pnpmPath = path.join(binDir, platform === 'win32' ? 'pnpm.exe' : 'pnpm');
  
  // Create bin directory
  if (!fs.existsSync(binDir)) {
    fs.mkdirSync(binDir, { recursive: true });
  }
  
  return new Promise((resolve) => {
    const file = fs.createWriteStream(pnpmPath);
    
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        console.log('❌ Failed to download pnpm binary');
        resolve(false);
        return;
      }
      
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        
        try {
          // Make executable (non-Windows)
          if (platform !== 'win32') {
            fs.chmodSync(pnpmPath, 0o755);
          }
          
          console.log('✅ pnpm binary downloaded successfully');
          console.log(`📍 Located at: ${pnpmPath}`);
          
          // Add to PATH for current process
          process.env.PATH = `${binDir}${path.delimiter}${process.env.PATH}`;
          
          resolve(true);
        } catch (error) {
          console.log('❌ Failed to make pnpm executable:', error.message);
          resolve(false);
        }
      });
      
      file.on('error', (err) => {
        console.log('❌ Error downloading pnpm:', err.message);
        resolve(false);
      });
    }).on('error', (err) => {
      console.log('❌ Error downloading pnpm:', err.message);
      resolve(false);
    });
  });
}

// Method 4: Create npm-based wrapper
function createNpmWrapper() {
  console.log('🔧 Creating npm-based pnpm wrapper...');
  
  const binDir = path.join(__dirname, 'node_modules', '.bin');
  const wrapperPath = path.join(binDir, 'pnpm');
  
  if (!fs.existsSync(binDir)) {
    fs.mkdirSync(binDir, { recursive: true });
  }
  
  const wrapperScript = `#!/bin/bash
# pnpm wrapper that uses npm
case "$1" in
  "install") npm install ;;
  "build") npm run build ;;
  "dev") npm run dev ;;
  "preview") npm run preview ;;
  "lint"|"eslint") npm run lint || npm run eslint ;;
  "prettier") npm run prettier ;;
  "test") npm run test ;;
  "add") shift; npm install "$@" ;;
  "remove") shift; npm uninstall "$@" ;;
  *) npm "$@" ;;
esac`;
  
  try {
    fs.writeFileSync(wrapperPath, wrapperScript);
    fs.chmodSync(wrapperPath, 0o755);
    
    console.log('✅ npm-based pnpm wrapper created');
    return true;
  } catch (error) {
    console.log('❌ Failed to create wrapper:', error.message);
    return false;
  }
}

// Main execution
async function main() {
  if (checkPnpmAvailable()) {
    process.exit(0);
  }
  
  // Try different methods in order
  if (tryEnableCorepack()) {
    process.exit(0);
  }
  
  if (tryNpmInstall()) {
    process.exit(0);
  }
  
  const binarySuccess = await downloadPnpmBinary();
  if (binarySuccess) {
    process.exit(0);
  }
  
  if (createNpmWrapper()) {
    console.log('✅ Fallback wrapper created - pnpm commands will use npm');
    process.exit(0);
  }
  
  console.log('❌ All methods failed. Please install pnpm manually:');
  console.log('   npm install -g pnpm');
  console.log('   OR visit: https://pnpm.io/installation');
  process.exit(1);
}

main().catch(console.error);