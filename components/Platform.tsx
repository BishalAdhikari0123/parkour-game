"use client";

import { RigidBody } from '@react-three/rapier';
import * as THREE from 'three';

interface PlatformProps {
  position: [number, number, number];
  size?: [number, number, number];
  color?: string;
}

export const Platform = ({ 
  position, 
  size = [2, 0.5, 2], 
  color = "#ff00ff" 
}: PlatformProps) => {
  // GTA-style toon material
  const material = new THREE.MeshToonMaterial({
    color: color,
    emissive: color,
    emissiveIntensity: 0.2,
  });

  const outlineMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    side: THREE.BackSide,
  });

  return (
    <RigidBody type="fixed" position={position}>
      <mesh receiveShadow castShadow>
        <boxGeometry args={size} />
        <primitive object={material} attach="material" />
      </mesh>
      <mesh scale={[1.04, 1.08, 1.04]}>
        <boxGeometry args={size} />
        <primitive object={outlineMaterial} attach="material" />
      </mesh>
    </RigidBody>
  );
};
