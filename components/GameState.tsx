"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import * as THREE from 'three';

interface GameStateContextType {
  isStarted: boolean;
  isFinished: boolean;
  startTime: number | null;
  finishTime: number | null;
  bestTime: number | null;
  checkpointPosition: THREE.Vector3;
  resetTrigger: number;
  startGame: () => void;
  finishGame: () => void;
  resetPlayer: () => void;
  updateCheckpoint: (position: THREE.Vector3) => void;
  restartGame: () => void;
}

const GameStateContext = createContext<GameStateContextType | undefined>(undefined);

const INITIAL_CHECKPOINT = new THREE.Vector3(0, 2, 0);

export const GameStateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [finishTime, setFinishTime] = useState<number | null>(null);
  const [bestTime, setBestTime] = useState<number | null>(() => {
    // Load best time from localStorage
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('parkour-best-time');
      return saved ? parseFloat(saved) : null;
    }
    return null;
  });
  const [checkpointPosition, setCheckpointPosition] = useState<THREE.Vector3>(
    INITIAL_CHECKPOINT.clone()
  );
  const [resetTrigger, setResetTrigger] = useState(0);

  const startGame = useCallback(() => {
    if (!isStarted) {
      setIsStarted(true);
      setStartTime(Date.now());
    }
  }, [isStarted]);

  const finishGame = useCallback(() => {
    if (!isFinished && startTime) {
      setIsFinished(true);
      const elapsed = Date.now() - startTime;
      setFinishTime(elapsed);

      // Update best time
      if (!bestTime || elapsed < bestTime) {
        setBestTime(elapsed);
        if (typeof window !== 'undefined') {
          localStorage.setItem('parkour-best-time', elapsed.toString());
        }
      }
    }
  }, [isFinished, startTime, bestTime]);

  const resetPlayer = useCallback(() => {
    // Trigger reset for all platforms
    setResetTrigger(prev => prev + 1);
  }, []);

  const updateCheckpoint = useCallback((position: THREE.Vector3) => {
    setCheckpointPosition(position.clone());
  }, []);

  const restartGame = useCallback(() => {
    setIsStarted(false);
    setIsFinished(false);
    setStartTime(null);
    setFinishTime(null);
    setCheckpointPosition(INITIAL_CHECKPOINT.clone());
    setResetTrigger(prev => prev + 1);
  }, []);

  return (
    <GameStateContext.Provider
      value={{
        isStarted,
        isFinished,
        startTime,
        finishTime,
        bestTime,
        checkpointPosition,
        resetTrigger,
        startGame,
        finishGame,
        resetPlayer,
        updateCheckpoint,
        restartGame,
      }}
    >
      {children}
    </GameStateContext.Provider>
  );
};

export const useGameState = () => {
  const context = useContext(GameStateContext);
  if (!context) {
    throw new Error('useGameState must be used within GameStateProvider');
  }
  return context;
};
