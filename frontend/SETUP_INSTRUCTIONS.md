# Pacman Game - Setup Instructions

## 🚨 Issue Fixed: pnpm ENOENT Error

The `pnpm failed: spawnSync pnpm ENOENT` error has been resolved with multiple automatic fallback solutions.

## ✅ Automatic Setup (Recommended)

The project now includes automatic pnpm installation that runs before builds:

```bash
# Just run npm install - pnpm will be automatically set up
npm install

# Or run the setup directly
npm run setup-pnpm
```

The `ensure-pnpm.js` script will try multiple methods:
1. **Corepack activation** (if available)
2. **Global npm installation** of pnpm
3. **Direct binary download** from GitHub releases
4. **Fallback npm wrapper** as last resort

## 🛠️ Manual Options (if needed)

### Option 1: Install pnpm globally

```bash
# Using npm
npm install -g pnpm

# Or using the installer script
curl -fsSL https://get.pnpm.io/install.sh | sh -

# Or using corepack (Node.js 16.10+)
corepack enable
corepack prepare pnpm@latest --activate
```

### Option 2: Use npx pnpm

If you can't install pnpm globally, you can use npx:

```bash
# Replace pnpm commands with npx pnpm
npx pnpm install
npx pnpm build
npx pnpm dev
```

### Option 3: Convert to npm (Alternative)

If pnpm is not available, you can use npm instead:

1. Delete `pnpm-lock.yaml`
2. Run `npm install`
3. Update scripts in `package.json` if needed

### Option 4: Use the provided wrapper script

A `pnpm` wrapper script has been created in the project root that uses npm as a fallback:

```bash
chmod +x ./pnpm
export PATH=".:$PATH"
./pnpm install
./pnpm build
```

## Running the Project

Once pnpm is installed:

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Run linting
pnpm eslint

# Run tests
pnpm test
```

## Project Structure

```
src/
├── components/          # React components
│   ├── game/           # Game-specific components
│   └── ui/             # Reusable UI components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
├── data/               # Game configuration and data
└── styles/             # CSS and styling
```

## Game Features

- ✅ Fully playable Pacman game
- ✅ Classic maze layout with proper collision detection
- ✅ Ghost AI with different states (chase, scatter, frightened)
- ✅ Power pellets that make ghosts vulnerable
- ✅ Score tracking and lives system
- ✅ Responsive design for mobile and desktop
- ✅ Touch controls for mobile devices
- ✅ Pause functionality and game states
- ✅ High scores, settings, and instructions pages

## Controls

- **Arrow Keys** or **WASD** - Move Pacman
- **Space Bar** - Pause/Resume game
- **Escape** - Return to menu
- **Touch Controls** - Available on mobile devices

Enjoy playing the classic Pacman game! 🎮