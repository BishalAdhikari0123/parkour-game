"use client";

import { useRef, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RigidBody, RapierRigidBody, CapsuleCollider } from '@react-three/rapier';
import * as THREE from 'three';
import { useGameState } from './GameState';
import { HumanBody } from './HumanBody';

export const Player = () => {
  const playerRef = useRef<RapierRigidBody>(null);
  const { camera } = useThree();
  const { startGame, checkpointPosition, resetPlayer } = useGameState();

  const [isGrounded, setIsGrounded] = useState(false);
  const [isClimbing, setIsClimbing] = useState(false);
  const [velocity, setVelocity] = useState({ x: 0, y: 0, z: 0 });
  const [canClimb, setCanClimb] = useState(false);
  
  const keysPressed = useRef<{ [key: string]: boolean }>({});
  const cameraOffset = useRef(new THREE.Vector3(0, 3, 8));
  const cameraTarget = useRef(new THREE.Vector3());
  const climbProgressRef = useRef(0);
  const climbStartPos = useRef(new THREE.Vector3());
  const climbTargetPos = useRef(new THREE.Vector3());
  const collisionCountRef = useRef(0);
  
  // Platform tracking
  const platformRef = useRef<RapierRigidBody | null>(null);
  const platformLastPos = useRef<THREE.Vector3 | null>(null);

  // Mouse control for camera rotation
  const cameraRotation = useRef({ horizontal: 0, vertical: 0.3 });
  const mouseSensitivity = 0.002;

  // Keyboard input handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.code] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.code] = false;
    };

    // Mouse movement for camera control
    const handleMouseMove = (e: MouseEvent) => {
      if (document.pointerLockElement) {
        cameraRotation.current.horizontal -= e.movementX * mouseSensitivity;
        cameraRotation.current.vertical += e.movementY * mouseSensitivity;
        
        // Clamp vertical rotation
        cameraRotation.current.vertical = Math.max(
          -Math.PI / 3,
          Math.min(Math.PI / 3, cameraRotation.current.vertical)
        );
      }
    };

    // Click to lock pointer
    const handleClick = () => {
      document.body.requestPointerLock();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  useFrame((state, delta) => {
    if (!playerRef.current) return;

    const player = playerRef.current;
    const currentVelocity = player.linvel();
    const position = player.translation();

    // Update velocity state for HumanBody animation
    setVelocity({ x: currentVelocity.x, y: currentVelocity.y, z: currentVelocity.z });

    // Fall detection
    if (position.y < -10) {
      // Reset to checkpoint
      player.setTranslation(checkpointPosition, true);
      player.setLinvel({ x: 0, y: 0, z: 0 }, true);
      player.setAngvel({ x: 0, y: 0, z: 0 }, true);
      setIsClimbing(false);
      platformRef.current = null;
      platformLastPos.current = null;
      resetPlayer(); // Trigger platform resets
      return;
    }

    // Platform movement tracking
    if (platformRef.current && isGrounded) {
      const platformPos = platformRef.current.translation();
      
      if (platformLastPos.current) {
        // Calculate how much the platform moved
        const platformDelta = new THREE.Vector3(
          platformPos.x - platformLastPos.current.x,
          platformPos.y - platformLastPos.current.y,
          platformPos.z - platformLastPos.current.z
        );
        
        // Move player by the same amount
        const newPos = new THREE.Vector3(
          position.x + platformDelta.x,
          position.y + platformDelta.y,
          position.z + platformDelta.z
        );
        
        player.setTranslation(newPos, true);
      }
      
      platformLastPos.current = new THREE.Vector3(platformPos.x, platformPos.y, platformPos.z);
    } else if (!isGrounded) {
      // Clear platform reference when not grounded
      platformRef.current = null;
      platformLastPos.current = null;
    }

    // Climbing animation
    if (isClimbing) {
      climbProgressRef.current += delta * 2; // Climb speed
      
      if (climbProgressRef.current >= 1) {
        // Finish climbing
        setIsClimbing(false);
        climbProgressRef.current = 0;
        player.setLinvel({ x: 0, y: 0, z: 0 }, true);
      } else {
        // Interpolate position during climb
        const t = climbProgressRef.current;
        const smoothT = t * t * (3 - 2 * t); // Smoothstep
        
        const newPos = new THREE.Vector3().lerpVectors(
          climbStartPos.current,
          climbTargetPos.current,
          smoothT
        );
        
        player.setTranslation(newPos, true);
        player.setLinvel({ x: 0, y: 0, z: 0 }, true);
      }
      
      // Update camera during climb
      const playerPos = new THREE.Vector3(position.x, position.y, position.z);
      cameraTarget.current.lerp(playerPos, 0.1);
      const idealCameraPos = cameraTarget.current.clone().add(cameraOffset.current);
      camera.position.lerp(idealCameraPos, 0.1);
      camera.lookAt(cameraTarget.current);
      return;
    }

    // Simple ground check based on vertical velocity and position
    const onGround = Math.abs(currentVelocity.y) < 0.1 && position.y > -5;
    setIsGrounded(onGround);

    // Movement
    const moveSpeed = 5;
    const jumpForce = 7;
    let moveX = 0;
    let moveZ = 0;

    if (keysPressed.current['KeyW']) moveZ -= 1;
    if (keysPressed.current['KeyS']) moveZ += 1;
    if (keysPressed.current['KeyA']) moveX -= 1;
    if (keysPressed.current['KeyD']) moveX += 1;

    // Normalize diagonal movement
    if (moveX !== 0 && moveZ !== 0) {
      moveX *= 0.707;
      moveZ *= 0.707;
    }

    // Convert to camera-relative movement
    const cameraDirection = new THREE.Vector3();
    cameraDirection.x = -Math.sin(cameraRotation.current.horizontal);
    cameraDirection.z = -Math.cos(cameraRotation.current.horizontal);
    
    const cameraRight = new THREE.Vector3();
    cameraRight.x = Math.cos(cameraRotation.current.horizontal);
    cameraRight.z = -Math.sin(cameraRotation.current.horizontal);
    
    const moveDirection = new THREE.Vector3();
    moveDirection.addScaledVector(cameraDirection, -moveZ);
    moveDirection.addScaledVector(cameraRight, moveX);
    
    if (moveDirection.length() > 0) {
      moveDirection.normalize();
    }

    // Start game on first movement
    if ((moveX !== 0 || moveZ !== 0) && currentVelocity.x === 0 && currentVelocity.z === 0) {
      startGame();
    }

    // Edge detection for climbing
    // Simplified approach: detect when player is near a wall (has collision) and not grounded
    const isMovingForward = moveDirection.length() > 0.1;
    
    if (keysPressed.current['Space'] && !onGround && isMovingForward && canClimb) {
      // Initiate climb
      climbStartPos.current.set(position.x, position.y, position.z);
      climbTargetPos.current.set(
        position.x + moveDirection.x * 1.2,
        position.y + 2.0, // Climb up 2 units
        position.z + moveDirection.z * 1.2
      );
      
      setIsClimbing(true);
      climbProgressRef.current = 0;
      keysPressed.current['Space'] = false;
      return;
    }

    // Apply movement
    if (moveDirection.length() > 0) {
      player.setLinvel(
        {
          x: moveDirection.x * moveSpeed,
          y: currentVelocity.y,
          z: moveDirection.z * moveSpeed,
        },
        true
      );
    } else {
      // Apply damping when no input
      player.setLinvel(
        {
          x: currentVelocity.x * 0.8,
          y: currentVelocity.y,
          z: currentVelocity.z * 0.8,
        },
        true
      );
    }

    // Jump
    if (keysPressed.current['Space'] && onGround) {
      player.setLinvel(
        {
          x: currentVelocity.x,
          y: jumpForce,
          z: currentVelocity.z,
        },
        true
      );
      keysPressed.current['Space'] = false; // Prevent holding
    }

    // Camera follow with smooth interpolation and mouse control
    const playerPos = new THREE.Vector3(position.x, position.y, position.z);
    cameraTarget.current.lerp(playerPos, 0.1);

    // Calculate camera position based on mouse rotation
    const distance = 8;
    const horizontalAngle = cameraRotation.current.horizontal;
    const verticalAngle = cameraRotation.current.vertical;
    
    const idealCameraPos = new THREE.Vector3(
      cameraTarget.current.x + distance * Math.sin(horizontalAngle) * Math.cos(verticalAngle),
      cameraTarget.current.y + 3 + distance * Math.sin(verticalAngle),
      cameraTarget.current.z + distance * Math.cos(horizontalAngle) * Math.cos(verticalAngle)
    );
    
    camera.position.lerp(idealCameraPos, 0.1);
    camera.lookAt(cameraTarget.current);
  });

  return (
    <RigidBody
      ref={playerRef}
      position={[0, 2, 0]}
      enabledRotations={[false, false, false]}
      linearDamping={0.5}
      angularDamping={1.0}
      canSleep={false}
      onCollisionEnter={(event) => {
        collisionCountRef.current++;
        setCanClimb(true);
        
        // Track platform for movement
        const otherBody = event.other.rigidBody;
        if (otherBody) {
          platformRef.current = otherBody as RapierRigidBody;
        }
      }}
      onCollisionExit={() => {
        collisionCountRef.current--;
        if (collisionCountRef.current <= 0) {
          collisionCountRef.current = 0;
          setCanClimb(false);
        }
      }}
    >
      <CapsuleCollider args={[0.5, 0.3]} />
      <HumanBody isGrounded={isGrounded} velocity={velocity} isClimbing={isClimbing} />
    </RigidBody>
  );
};
