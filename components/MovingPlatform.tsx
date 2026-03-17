"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, RapierRigidBody } from '@react-three/rapier';
import * as THREE from 'three';

interface MovingPlatformProps {
  position: [number, number, number];
  size?: [number, number, number];
  axis?: 'x' | 'y' | 'z';
  distance?: number;
  speed?: number;
  color?: string;
}

export const MovingPlatform = ({
  position,
  size = [2, 0.5, 2],
  axis = 'x',
  distance = 3,
  speed = 1,
  color = "#00d4ff"
}: MovingPlatformProps) => {
  const platformRef = useRef<RapierRigidBody>(null);
  const timeRef = useRef(0);
  const basePosition = useRef(new THREE.Vector3(...position));

  const material = new THREE.MeshToonMaterial({
    color: color,
    emissive: color,
    emissiveIntensity: 0.3,
  });

  const outlineMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    side: THREE.BackSide,
  });

  useFrame((state, delta) => {
    if (!platformRef.current) return;

    timeRef.current += delta * speed;
    const offset = Math.sin(timeRef.current) * distance;

    const newPos = basePosition.current.clone();
    if (axis === 'x') newPos.x += offset;
    if (axis === 'y') newPos.y += offset;
    if (axis === 'z') newPos.z += offset;

    platformRef.current.setTranslation(newPos, true);
  });

  return (
    <RigidBody
      ref={platformRef}
      type="kinematicPosition"
      position={position}
    >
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
