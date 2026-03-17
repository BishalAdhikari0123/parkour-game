"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { useGameState } from './GameState';

interface FinishBlockProps {
  position: [number, number, number];
  size?: [number, number, number];
}

export const FinishBlock = ({
  position,
  size = [2, 2, 2]
}: FinishBlockProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const outlineRef = useRef<THREE.Mesh>(null);
  const { finishGame, isFinished } = useGameState();

  useFrame((state) => {
    if (meshRef.current && !isFinished) {
      meshRef.current.rotation.y = state.clock.elapsedTime;
    }
    if (outlineRef.current && !isFinished) {
      outlineRef.current.rotation.y = state.clock.elapsedTime;
    }
  });

  const handleCollisionEnter = () => {
    if (!isFinished) {
      finishGame();
    }
  };

  // GTA-style materials
  const material = new THREE.MeshToonMaterial({
    color: '#00ff00',
    emissive: '#00ff00',
    emissiveIntensity: 0.8,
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
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={size} />
        <primitive object={material} attach="material" />
      </mesh>
      <mesh ref={outlineRef} scale={[1.08, 1.08, 1.08]}>
        <boxGeometry args={size} />
        <primitive object={outlineMaterial} attach="material" />
      </mesh>
    </RigidBody>
  );
};
