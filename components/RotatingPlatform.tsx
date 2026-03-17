"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, RapierRigidBody } from '@react-three/rapier';
import * as THREE from 'three';

interface RotatingPlatformProps {
  position: [number, number, number];
  size?: [number, number, number];
  speed?: number;
  color?: string;
}

export const RotatingPlatform = ({
  position,
  size = [2, 0.5, 2],
  speed = 0.5,
  color = "#ff3366"
}: RotatingPlatformProps) => {
  const platformRef = useRef<RapierRigidBody>(null);
  const rotationRef = useRef(0);

  const material = new THREE.MeshToonMaterial({
    color: color,
    emissive: color,
    emissiveIntensity: 0.25,
  });

  const outlineMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    side: THREE.BackSide,
  });

  useFrame((state, delta) => {
    if (!platformRef.current) return;

    rotationRef.current += delta * speed;
    
    const quaternion = new THREE.Quaternion();
    quaternion.setFromEuler(new THREE.Euler(0, rotationRef.current, 0));
    
    platformRef.current.setRotation(quaternion, true);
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
