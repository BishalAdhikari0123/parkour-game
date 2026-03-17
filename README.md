# 3D Parkour Game

A complete 3D parkour/obby browser game built with Next.js 14, React Three Fiber, and Rapier physics.

## Features

- **Simple clean humanoid character** with smooth design:
  - Rounded head using sphere geometry
  - Smooth capsule-based limbs for natural look
  - Clean animations with arm and leg swing
  - Blue outfit with proper proportions
- **Mouse-controlled camera** with pointer lock
  - Free-look camera control with mouse
  - Camera-relative movement (WASD moves based on where you're looking)
  - Smooth camera follow and rotation
- **Physics-based movement** with WASD controls and jumping
- **Edge climbing mechanic** - press Space while against a wall to climb up ledges
- **Multiple platform types**:
  - Static platforms
  - Moving platforms (horizontal and vertical) - **character sticks to platform and moves with it!**
  - Rotating platforms
  - Falling platforms (collapse after stepping on them) - **reset when respawning!**
- **Checkpoint system** for respawning
- **Timer system** with best time tracking (saved to localStorage)
- **Finish block** with completion modal
- **Smooth third-person camera** following the player
- **Clean, modular architecture** with TypeScript

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## Controls

- **Mouse Movement** - Look around / Control camera direction
- **W/A/S/D** - Move forward/left/backward/right (relative to camera direction)
- **Space** - Jump (or climb when against a wall/edge)
- **Click** - Lock mouse pointer for camera control
- **Restart button** - Reset the level and timer

## How to Play

1. **Click anywhere** to lock your mouse pointer
2. **Move your mouse** to look around
3. **Use WASD** to move in the direction you're looking
4. Movement is relative to where the camera is facing (like a third-person game)

## How to Climb

When you approach a wall or ledge:
1. Move towards the wall (W/A/S/D)
2. While touching the wall, press **Space** to climb up
3. The character will smoothly climb up approximately 2 units
4. Use this to reach higher platforms!

## Game Objective

Navigate through the floating platforms to reach the green finish block. If you fall, you'll respawn at the last checkpoint. Try to complete the level as fast as possible!

## Project Structure

```
/app
  page.tsx              # Main page component
  layout.tsx            # Root layout
  globals.css           # Global styles

/components
  GameCanvas.tsx        # 3D Canvas wrapper with lighting and physics
  GameState.tsx         # Global game state management (Context)
  Player.tsx            # Player controller with physics and climbing
  HumanBody.tsx         # Humanoid character model with animations
  Platform.tsx          # Static platform
  MovingPlatform.tsx    # Platform that moves along an axis
  RotatingPlatform.tsx  # Platform that rotates
  FallingPlatform.tsx   # Platform that falls when touched
  Checkpoint.tsx        # Checkpoint trigger
  FinishBlock.tsx       # Level finish trigger
  TimerUI.tsx           # UI overlay with timer and modals
  Level.tsx             # Level design with all platforms
```

## Technical Details

- **Framework**: Next.js 14 (App Router)
- **3D Rendering**: React Three Fiber
- **Physics**: @react-three/rapier
  - **Platform Sticking System**: Player tracks the platform they're standing on and applies its movement delta each frame
  - When player lands on a moving platform, the platform reference is stored
  - Player position is updated by the platform's movement delta to create a "sticking" effect
  - System automatically clears when player jumps or leaves platform
  - **Platform Reset System**: Falling platforms subscribe to global resetTrigger state
  - When player respawns, all falling platforms reset to original position
- **Camera System**:
  - Pointer lock API for mouse capture
  - Mouse movement controls camera rotation (horizontal and vertical)
  - WASD movement is calculated relative to camera direction
  - Smooth interpolated camera follow with configurable distance
- **Character Model**:
  - Simple sphere head for clean appearance
  - Capsule geometries for limbs (smooth rounded shapes)
  - Minimal polygon count for performance
  - Real-time procedural walking animation
- **Language**: TypeScript
- **Performance**: Optimized for 60fps with efficient geometries

## Customization

### Creating New Levels

Edit `components/Level.tsx` to add, remove, or modify platforms. Each platform component accepts:

- `position`: [x, y, z] coordinates
- `size`: [width, height, depth] dimensions
- `color`: Hex color string

### Adjusting Physics

Modify physics parameters in:
- `components/Player.tsx` - Player movement speed, jump force
- `components/GameCanvas.tsx` - Global gravity
- Individual platform files - Platform-specific behavior

## License

Open source - feel free to modify and use as you wish!
