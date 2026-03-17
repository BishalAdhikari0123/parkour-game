"use client";

import { GameStateProvider } from '@/components/GameState';
import { GameCanvas } from '@/components/GameCanvas';
import { TimerUI } from '@/components/TimerUI';

export default function Home() {
  return (
    <GameStateProvider>
      <main style={{ 
        width: '100vw', 
        height: '100vh', 
        margin: 0, 
        padding: 0, 
        overflow: 'hidden' 
      }}>
        <GameCanvas />
        <TimerUI />
      </main>
    </GameStateProvider>
  );
}
