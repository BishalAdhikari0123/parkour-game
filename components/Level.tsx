"use client";

import { Platform } from './Platform';
import { MovingPlatform } from './MovingPlatform';
import { RotatingPlatform } from './RotatingPlatform';
import { FallingPlatform } from './FallingPlatform';
import { Checkpoint } from './Checkpoint';
import { FinishBlock } from './FinishBlock';
import { Player } from './Player';

export const Level = () => {
  return (
    <>
      {/* Player */}
      <Player />

      {/* Ground plane (far below) */}
      <mesh receiveShadow position={[0, -50, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>

      {/* START PLATFORM */}
      <Platform position={[0, 0, 0]} size={[4, 0.5, 4]} color="#4a5568" />

      {/* SECTION 1: Small jumps */}
      <Platform position={[0, 0, -5]} size={[2, 0.5, 2]} color="#718096" />
      <Platform position={[0, 0.5, -8]} size={[2, 0.5, 2]} color="#718096" />
      <Platform position={[0, 1, -11]} size={[2, 0.5, 2]} color="#718096" />

      {/* SECTION 2: Moving platforms */}
      <MovingPlatform 
        position={[0, 1, -14]} 
        size={[2, 0.5, 2]} 
        axis="x" 
        distance={2} 
        speed={1.5}
        color="#5a67d8"
      />
      <MovingPlatform 
        position={[0, 1.5, -17]} 
        size={[2, 0.5, 2]} 
        axis="x" 
        distance={2.5} 
        speed={1.2}
        color="#5a67d8"
      />

      {/* SECTION 3: Rotating platform */}
      <RotatingPlatform 
        position={[0, 2, -21]} 
        size={[3, 0.5, 3]} 
        speed={0.8}
        color="#ed8936"
      />

      {/* CHECKPOINT 1 */}
      <Checkpoint position={[0, 3, -24]} size={[3, 3, 3]} />
      <Platform position={[0, 2, -24]} size={[3, 0.5, 3]} color="#4a5568" />

      {/* SECTION 4: Narrow platforms */}
      <Platform position={[-2, 2, -27]} size={[1.5, 0.5, 1.5]} color="#718096" />
      <Platform position={[2, 2.5, -30]} size={[1.5, 0.5, 1.5]} color="#718096" />
      <Platform position={[-2, 3, -33]} size={[1.5, 0.5, 1.5]} color="#718096" />
      
      {/* CLIMBING SECTION: Wall with ledge */}
      <Platform position={[0, 2.5, -35]} size={[3, 3, 0.5]} color="#8b7355" /> {/* Wall */}
      <Platform position={[0, 4.5, -36]} size={[2, 0.5, 2]} color="#718096" /> {/* Ledge to climb to */}

      {/* SECTION 5: Falling platforms */}
      <FallingPlatform position={[0, 4.5, -39]} size={[2, 0.5, 2]} color="#d69e2e" />
      <FallingPlatform position={[0, 4.5, -42]} size={[2, 0.5, 2]} color="#d69e2e" />

      {/* CLIMBING SECTION 2: Higher wall */}
      <Platform position={[0, 4, -44]} size={[3, 4, 0.5]} color="#8b7355" /> {/* Tall wall */}
      <Platform position={[0, 6.5, -45]} size={[2.5, 0.5, 2.5]} color="#718096" /> {/* High ledge */}

      {/* SECTION 6: Moving platform challenge */}
      <MovingPlatform 
        position={[0, 7, -48]} 
        size={[2, 0.5, 2]} 
        axis="y" 
        distance={1.5} 
        speed={2}
        color="#5a67d8"
      />

      {/* SECTION 7: Final platforms */}
      <Platform position={[3, 8, -51]} size={[2, 0.5, 2]} color="#718096" />
      <Platform position={[-3, 8.5, -54]} size={[2, 0.5, 2]} color="#718096" />
      <Platform position={[0, 9, -57]} size={[2, 0.5, 2]} color="#718096" />

      {/* SECTION 8: Long jump to finish */}
      <Platform position={[0, 9, -62]} size={[3, 0.5, 3]} color="#4a5568" />

      {/* FINISH BLOCK */}
      <FinishBlock position={[0, 11, -62]} size={[2, 2, 2]} />

      {/* AMBIENT DECORATION - Floating platforms in background */}
      <Platform position={[-10, 1, -20]} size={[2, 0.5, 2]} color="#2d3748" />
      <Platform position={[10, 2, -30]} size={[2, 0.5, 2]} color="#2d3748" />
      <Platform position={[-8, 3, -40]} size={[2, 0.5, 2]} color="#2d3748" />
      <Platform position={[12, 4, -50]} size={[2, 0.5, 2]} color="#2d3748" />
    </>
  );
};
