"use client";

import { useEffect, useState } from 'react';
import { useGameState } from './GameState';

const formatTime = (ms: number) => {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = Math.floor((ms % 1000) / 10);

  return `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
};

export const TimerUI = () => {
  const { isStarted, isFinished, startTime, finishTime, bestTime, restartGame } = useGameState();
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if (!isStarted || isFinished) return;

    const interval = setInterval(() => {
      if (startTime) {
        setCurrentTime(Date.now() - startTime);
      }
    }, 10);

    return () => clearInterval(interval);
  }, [isStarted, isFinished, startTime]);

  return (
    <>
      {/* Timer Display */}
      <div style={{
        position: 'fixed',
        top: '20px',
        left: '20px',
        color: 'white',
        fontSize: '24px',
        fontFamily: 'monospace',
        textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
        zIndex: 1000,
        userSelect: 'none',
      }}>
        <div>Time: {formatTime(isFinished && finishTime ? finishTime : currentTime)}</div>
        {bestTime && (
          <div style={{ fontSize: '18px', marginTop: '8px', color: '#ffd700' }}>
            Best: {formatTime(bestTime)}
          </div>
        )}
      </div>

      {/* Restart Button */}
      <button
        onClick={restartGame}
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          padding: '10px 20px',
          fontSize: '16px',
          fontFamily: 'monospace',
          background: 'rgba(0, 0, 0, 0.7)',
          color: 'white',
          border: '2px solid #fff',
          borderRadius: '8px',
          cursor: 'pointer',
          zIndex: 1000,
          userSelect: 'none',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(0, 0, 0, 0.7)';
        }}
      >
        Restart
      </button>

      {/* Instructions */}
      {!isStarted && (
        <div style={{
          position: 'fixed',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'white',
          fontSize: '18px',
          fontFamily: 'sans-serif',
          textAlign: 'center',
          textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
          zIndex: 1000,
          userSelect: 'none',
        }}>
          <div>MOUSE to look • WASD to move • SPACE to jump/climb</div>
          <div style={{ marginTop: '8px', fontSize: '14px', opacity: 0.8 }}>
            Click to lock mouse • Move to start timer
          </div>
        </div>
      )}

      {/* Finish Modal */}
      {isFinished && finishTime && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 2000,
          userSelect: 'none',
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '40px',
            borderRadius: '16px',
            textAlign: 'center',
            color: 'white',
            fontFamily: 'sans-serif',
            boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
          }}>
            <h1 style={{ margin: '0 0 20px 0', fontSize: '48px' }}>🎉 Level Complete!</h1>
            <div style={{ fontSize: '32px', marginBottom: '20px', fontFamily: 'monospace' }}>
              {formatTime(finishTime)}
            </div>
            {bestTime && finishTime <= bestTime && (
              <div style={{ fontSize: '24px', marginBottom: '20px', color: '#ffd700' }}>
                ⭐ New Best Time! ⭐
              </div>
            )}
            {bestTime && finishTime > bestTime && (
              <div style={{ fontSize: '18px', marginBottom: '20px', opacity: 0.8 }}>
                Best: {formatTime(bestTime)}
              </div>
            )}
            <button
              onClick={restartGame}
              style={{
                padding: '15px 40px',
                fontSize: '20px',
                background: 'white',
                color: '#667eea',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                marginTop: '10px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </>
  );
};
