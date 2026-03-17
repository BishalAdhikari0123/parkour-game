"use client";

import { useState } from 'react';
import { RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { useGameState } from './GameState';

interface CheckpointProps {
  position: [number, number, number];
  size?: [number, number, number];
}

export const Checkpoint = ({
  position,
  size = [2, 2, 2]
}: CheckpointProps) => {
  const [isActivated, setIsActivated] = useState(false);
  const { updateCheckpoint } = useGameState();

  const handleCollisionEnter = () => {
    if (!isActivated) {
      setIsActivated(true);
      const checkpointPos = new THREE.Vector3(position[0], position[1] + 1, position[2]);
      updateCheckpoint(checkpointPos);
    }
  };

  // GTA-style materials
  const activeMaterial = new THREE.MeshToonMaterial({
    color: '#00ff00',
    emissive: '#00ff00',
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.6,
  });

  const inactiveMaterial = new THREE.MeshToonMaterial({
    color: '#ffff00',
    emissive: '#ffff00',
    emissiveIntensity: 0.6,
    transparent: true,
    opacity: 0.5,
  });

  const outlineMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    side: THREE.BackSide,
  });

  return (
    <RigidBody
      type="fixed"
      position={position}
      sensor
      onIntersectionEnter={handleCollisionEnter}
    >
      <mesh>
        <boxGeometry args={size} />
        <primitive object={isActivated ? activeMaterial : inactiveMaterial} attach="material" />
      </mesh>
      <mesh scale={[1.06, 1.06, 1.06]}>
        <boxGeometry args={size} />
        <primitive object={outlineMaterial} attach="material" />
      </mesh>
    </RigidBody>
  );
};
