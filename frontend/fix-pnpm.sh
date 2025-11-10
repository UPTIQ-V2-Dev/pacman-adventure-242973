#!/bin/bash
# Fix pnpm installation issue

set -e

echo "Fixing pnpm installation..."

# Check if node is available
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is required but not found"
    exit 1
fi

# Check if npm is available
if ! command -v npm &> /dev/null; then
    echo "Error: npm is required but not found"
    exit 1
fi

echo "Node.js and npm are available"

# Try to use corepack if available
if command -v corepack &> /dev/null; then
    echo "Attempting to use corepack..."
    corepack enable || true
    corepack prepare pnpm@latest --activate || true
    
    # Check if pnpm is now available
    if command -v pnpm &> /dev/null; then
        echo "pnpm successfully enabled via corepack"
        pnpm install
        exit 0
    fi
fi

# Try to install pnpm globally with npm
echo "Attempting to install pnpm globally with npm..."
npm install -g pnpm 2>/dev/null || true

# Check if pnpm is now available
if command -v pnpm &> /dev/null; then
    echo "pnpm successfully installed globally"
    pnpm install
    exit 0
fi

# Fallback: run the Node.js installer script
echo "Fallback: using Node.js installer script..."
node install-pnpm.js

echo "pnpm setup complete"