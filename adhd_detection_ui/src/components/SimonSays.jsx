// src/components/SimonSays.jsx
import React, { useState, useEffect } from 'react';
import WebcamRecorder from './WebcamRecorder';

const commands = [
  { text: 'Jump', simonSays: true },
  { text: 'Wave Arms', simonSays: false },
  { text: 'Touch Nose', simonSays: true },
  { text: 'Spin', simonSays: false },
];

const SimonSays = () => {
  const [gameState, setGameState] = useState('start');
  const [currentCommand, setCurrentCommand] = useState(null);
  const [score, setScore] = useState(0);
  const [commandIndex, setCommandIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [label, setLabel] = useState('');
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval;
    if (gameState === 'playing' && !isPaused) {
      interval = setInterval(() => {
        if (commandIndex < commands.length - 1) {
          setCommandIndex(commandIndex + 1);
          setCurrentCommand(commands[commandIndex + 1]);
          setScore(score + 5); // Mock score
        } else {
          setGameState('end');
          setIsRecording(false);
        }
      }, 3000); // New command every 3 seconds
    }
    return () => clearInterval(interval);
  }, [gameState, isPaused, commandIndex, score]);

  const startGame = () => {
    setGameState('playing');
    setIsRecording(true);
    setCurrentCommand(commands[0]);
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
    a.download = `simon_says_${label}_${Date.now()}.mp4`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-green-100 flex flex-col items-center justify-center p-4">
      {gameState === 'start' && (
        <div className="bg-white p-6 rounded-lg shadow-lg text-center">
          <h1 className="text-3xl font-bold text-green-600 mb-4">Simon Says Freeze</h1>
          <p className="text-lg mb-4">Move only when Simon Says!</p>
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
          <h1 className="text-2xl font-bold text-center mb-4">
            {currentCommand?.simonSays ? 'Simon Says: ' : ''}{currentCommand?.text}
          </h1>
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
          <h1 className="text-3xl font-bold text-green-600 mb-4">Game Over!</h1>
          <p className="text-lg mb-4">Final Score: {score}</p>
          <button
            onClick={() => {
              setGameState('start');
              setScore(0);
              setCommandIndex(0);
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

export default SimonSays;