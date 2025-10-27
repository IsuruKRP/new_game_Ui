// src/components/BalanceBeam.jsx
import React, { useState, useEffect, useRef } from 'react';
import WebcamRecorder from './WebcamRecorder';

const BalanceBeam = () => {
  const [gameState, setGameState] = useState('start');
  const [score, setScore] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [label, setLabel] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    let interval;
    if (gameState === 'playing' && !isPaused) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      let obstacleX = 50;
      let playerX = canvas.width / 2;

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'brown';
        ctx.fillRect(0, canvas.height - 20, canvas.width, 20);
        ctx.fillStyle = 'blue';
        ctx.fillRect(playerX - 10, canvas.height - 40, 20, 20);
        ctx.fillStyle = 'red';
        ctx.fillRect(obstacleX, 0, 20, 20);
      };

      interval = setInterval(() => {
        setScore(score + 1);
        obstacleX = Math.random() * (canvas.width - 20);
        draw();
      }, 1000); // New obstacle every second
    }
    return () => clearInterval(interval);
  }, [gameState, isPaused, score]);

  const startGame = () => {
    setGameState('playing');
    setIsRecording(true);
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
    setIsRecording(!isPaused);
  };

  const stopAndSave = () => {
    setGameState('end');
    setIsRecording(false);
    setIsPaused(false);
  };

  const handleVideoSave = (blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `balance_beam_${label}_${Date.now()}.mp4`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-yellow-100 flex flex-col items-center justify-center p-4">
      {gameState === 'start' && (
        <div className="bg-white p-6 rounded-lg shadow-lg text-center">
          <h1 className="text-3xl font-bold text-yellow-600 mb-4">Balance Beam Dodge</h1>
          <p className="text-lg mb-4">Lean left or right to dodge obstacles!</p>
          <input
            type="text"
            placeholder="Enter label (ADHD/non-ADHD)"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="border p-2 rounded mb-4 w-full"
          />
          <button
            onClick={startGame}
            className="bg-green-500 text-white px-6 py-3 rounded-lg text-lg"
          >
            Start Game
          </button>
        </div>
      )}

      {gameState === 'playing' && (
        <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-4xl">
          <h1 className="text-2xl font-bold text-center mb-4">Dodge the Obstacles!</h1>
          <canvas ref={canvasRef} width="400" height="200" className="w-full mb-4" />
          <WebcamRecorder isRecording={isRecording} onVideoSave={handleVideoSave} />
          <div className="flex justify-between mt-4">
            <p className="text-lg">Score: {score}</p>
            <div className="space-x-2">
              <button
                onClick={togglePause}
                className="bg-yellow-500 text-white px-4 py-2 rounded"
              >
                {isPaused ? 'Resume' : 'Pause'}
              </button>
              <button
                onClick={stopAndSave}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Stop and Save
              </button>
            </div>
          </div>
        </div>
      )}

      {gameState === 'end' && (
        <div className="bg-white p-6 rounded-lg shadow-lg text-center">
          <h1 className="text-3xl font-bold text-yellow-600 mb-4">Game Over!</h1>
          <p className="text-lg mb-4">Final Score: {score}</p>
          <button
            onClick={() => {
              setGameState('start');
              setScore(0);
              setLabel('');
            }}
            className="bg-green-500 text-white px-6 py-3 rounded-lg text-lg"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};

export default BalanceBeam;