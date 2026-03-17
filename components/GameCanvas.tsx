"use client";

import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Level } from './Level';

export const GameCanvas = () => {
  return (
    <Canvas
      shadows
      camera={{
        position: [0, 5, 10],
        fov: 60,
      }}
      style={{
        width: '100vw',
        height: '100vh',
        display: 'block',
      }}
    >
      {/* Lighting - GTA style */}
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
      />
      <directionalLight position={[-10, 10, -10]} intensity={0.5} />
      <hemisphereLight args={['#87ceeb', '#e6d5ac', 0.4]} />

      {/* GTA-style sky background */}
      <color attach="background" args={['#87ceeb']} />
      <fog attach="fog" args={['#b5d8f0', 40, 100]} />

      {/* Physics World */}
      <Physics gravity={[0, -20, 0]}>
        <Level />
      </Physics>
    </Canvas>
  );
};
