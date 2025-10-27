// src/components/PoseMirror.jsx
import React, { useState, useEffect } from 'react';
import WebcamRecorder from './WebcamRecorder';

const poses = [
  'Raise Left Arm',
  'Raise Right Arm',
  'Touch Nose',
  'Squat',
];

const PoseMirror = () => {
  const [gameState, setGameState] = useState('start'); // start, playing, paused, end
  const [currentPose, setCurrentPose] = useState('');
  const [score, setScore] = useState(0);
  const [poseIndex, setPoseIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [label, setLabel] = useState('');
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let timer;
    if (gameState === 'playing' && !isPaused) {
      timer = setTimeout(() => {
        if (poseIndex < poses.length - 1) {
          setPoseIndex(poseIndex + 1);
          setCurrentPose(poses[poseIndex + 1]);
          setScore(score + 10); // Mock score
        } else {
          setGameState('end');
          setIsRecording(false);
        }
      }, 3000); // New pose every 3 seconds
    }
    return () => clearTimeout(timer);
  }, [gameState, isPaused, poseIndex, score]);

  const startGame = () => {
    setGameState('playing');
    setIsRecording(true);
    setCurrentPose(poses[0]);
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
    setIsRecording(!isPaused); // Pause/resume recording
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
    a.download = `pose_mirror_${label}_${Date.now()}.mp4`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-blue-100 flex flex-col items-center justify-center p-4">
      {gameState === 'start' && (
        <div className="bg-white p-6 rounded-lg shadow-lg text-center">
          <h1 className="text-3xl font-bold text-blue-600 mb-4">Pose Mirror Challenge</h1>
          <p className="text-lg mb-4">Copy the poses shown on the screen!</p>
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
          <h1 className="text-2xl font-bold text-center mb-4">Pose: {currentPose}</h1>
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
          <h1 className="text-3xl font-bold text-blue-600 mb-4">Game Over!</h1>
          <p className="text-lg mb-4">Final Score: {score}</p>
          <button
            onClick={() => {
              setGameState('start');
              setScore(0);
              setPoseIndex(0);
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

export default PoseMirror;