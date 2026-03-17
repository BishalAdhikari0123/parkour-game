"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HumanBodyProps {
  isGrounded: boolean;
  velocity: { x: number; y: number; z: number };
  isClimbing: boolean;
}

export const HumanBody = ({ isGrounded, velocity, isClimbing }: HumanBodyProps) => {
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  useFrame((state, delta) => {
    if (!isGrounded || isClimbing) {
      timeRef.current = 0;
      return;
    }

    const movementSpeed = Math.sqrt(velocity.x ** 2 + velocity.z ** 2);
    
    if (movementSpeed > 0.1) {
      timeRef.current += delta * movementSpeed * 4;

      // Arm swing
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = Math.sin(timeRef.current) * 0.5;
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = Math.sin(timeRef.current + Math.PI) * 0.5;
      }

      // Leg swing
      if (leftLegRef.current) {
        leftLegRef.current.rotation.x = Math.sin(timeRef.current + Math.PI) * 0.6;
      }
      if (rightLegRef.current) {
        rightLegRef.current.rotation.x = Math.sin(timeRef.current) * 0.6;
      }
    } else {
      // Reset to neutral position
      if (leftArmRef.current) leftArmRef.current.rotation.x *= 0.9;
      if (rightArmRef.current) rightArmRef.current.rotation.x *= 0.9;
      if (leftLegRef.current) leftLegRef.current.rotation.x *= 0.9;
      if (rightLegRef.current) rightLegRef.current.rotation.x *= 0.9;
    }
  });

  // GTA-style outline material
  const outlineMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    side: THREE.BackSide,
  });

  // GTA-style toon shaded materials
  const skinMaterial = new THREE.MeshToonMaterial({
    color: '#ffb380',
    emissive: '#ffb380',
    emissiveIntensity: 0.1,
  });

  const shirtMaterial = new THREE.MeshToonMaterial({
    color: '#00d4ff',
    emissive: '#00d4ff',
    emissiveIntensity: 0.15,
  });

  const pantsMaterial = new THREE.MeshToonMaterial({
    color: '#1a1a2e',
    emissive: '#1a1a2e',
    emissiveIntensity: 0.1,
  });

  return (
    <group>
      {/* Head - GTA style with outline */}
      <mesh position={[0, 0.65, 0]} castShadow>
        <sphereGeometry args={[0.18, 12, 12]} />
        <primitive object={skinMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 0.65, 0]} scale={[1.1, 1.1, 1.1]}>
        <sphereGeometry args={[0.18, 12, 12]} />
        <primitive object={outlineMaterial} attach="material" />
      </mesh>

      {/* Torso - Angular GTA style with outline */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[0.35, 0.45, 0.22]} />
        <primitive object={shirtMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 0.2, 0]} scale={[1.08, 1.08, 1.08]}>
        <boxGeometry args={[0.35, 0.45, 0.22]} />
        <primitive object={outlineMaterial} attach="material" />
      </mesh>

      {/* Arms - GTA style with outlines */}
      <group ref={leftArmRef} position={[-0.24, 0.35, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow>
          <boxGeometry args={[0.12, 0.4, 0.12]} />
          <primitive object={shirtMaterial} attach="material" />
        </mesh>
        <mesh position={[0, -0.2, 0]} scale={[1.1, 1.05, 1.1]}>
          <boxGeometry args={[0.12, 0.4, 0.12]} />
          <primitive object={outlineMaterial} attach="material" />
        </mesh>
      </group>

      <group ref={rightArmRef} position={[0.24, 0.35, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow>
          <boxGeometry args={[0.12, 0.4, 0.12]} />
          <primitive object={shirtMaterial} attach="material" />
        </mesh>
        <mesh position={[0, -0.2, 0]} scale={[1.1, 1.05, 1.1]}>
          <boxGeometry args={[0.12, 0.4, 0.12]} />
          <primitive object={outlineMaterial} attach="material" />
        </mesh>
      </group>

      {/* Legs - GTA style with outlines */}
      <group ref={leftLegRef} position={[-0.1, -0.05, 0]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <boxGeometry args={[0.14, 0.5, 0.14]} />
          <primitive object={pantsMaterial} attach="material" />
        </mesh>
        <mesh position={[0, -0.28, 0]} scale={[1.08, 1.04, 1.08]}>
          <boxGeometry args={[0.14, 0.5, 0.14]} />
          <primitive object={outlineMaterial} attach="material" />
        </mesh>
      </group>

      <group ref={rightLegRef} position={[0.1, -0.05, 0]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <boxGeometry args={[0.14, 0.5, 0.14]} />
          <primitive object={pantsMaterial} attach="material" />
        </mesh>
        <mesh position={[0, -0.28, 0]} scale={[1.08, 1.04, 1.08]}>
          <boxGeometry args={[0.14, 0.5, 0.14]} />
          <primitive object={outlineMaterial} attach="material" />
        </mesh>
      </group>
    </group>
  );
};
