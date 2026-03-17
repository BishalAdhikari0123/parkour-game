"use client";

import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, RapierRigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { useGameState } from './GameState';

interface FallingPlatformProps {
  position: [number, number, number];
  size?: [number, number, number];
  color?: string;
}

export const FallingPlatform = ({
  position,
  size = [2, 0.5, 2],
  color = "#ff0066"
}: FallingPlatformProps) => {
  const platformRef = useRef<RapierRigidBody>(null);
  const [isFalling, setIsFalling] = useState(false);
  const [touched, setTouched] = useState(false);
  const touchTimeRef = useRef(0);
  const originalPosition = useRef(new THREE.Vector3(...position));
  const { resetTrigger } = useGameState();

  // Reset platform when resetTrigger changes
  useEffect(() => {
    if (resetTrigger > 0 && platformRef.current) {
      platformRef.current.setTranslation(originalPosition.current, true);
      platformRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
      setIsFalling(false);
      setTouched(false);
      touchTimeRef.current = 0;
    }
  }, [resetTrigger]);

  useFrame((state, delta) => {
    if (!platformRef.current) return;

    if (touched && !isFalling) {
      touchTimeRef.current += delta;
      
      // Wait 0.5 seconds before falling
      if (touchTimeRef.current >= 0.5) {
        setIsFalling(true);
      }
    }

    // Check if platform fell too far, reset it
    const currentPos = platformRef.current.translation();
    if (currentPos.y < -20) {
      platformRef.current.setTranslation(originalPosition.current, true);
      platformRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
      setIsFalling(false);
      setTouched(false);
      touchTimeRef.current = 0;
    }
  });

  const handleCollisionEnter = () => {
    if (!touched) {
      setTouched(true);
    }
  };

  // GTA-style materials
  const normalMaterial = new THREE.MeshToonMaterial({
    color: color,
    emissive: color,
    emissiveIntensity: 0.2,
  });

  const warningMaterial = new THREE.MeshToonMaterial({
    color: '#ffff00',
    emissive: '#ffff00',
    emissiveIntensity: 0.6,
  });

  const outlineMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    side: THREE.BackSide,
  });

  return (
    <RigidBody
      ref={platformRef}
      type={isFalling ? "dynamic" : "fixed"}
      position={position}
      onCollisionEnter={handleCollisionEnter}
    >
      <mesh receiveShadow castShadow>
        <boxGeometry args={size} />
        <primitive object={touched && !isFalling ? warningMaterial : normalMaterial} attach="material" />
      </mesh>
      <mesh scale={[1.04, 1.08, 1.04]}>
        <boxGeometry args={size} />
        <primitive object={outlineMaterial} attach="material" />
      </mesh>
    </RigidBody>
  );
};
