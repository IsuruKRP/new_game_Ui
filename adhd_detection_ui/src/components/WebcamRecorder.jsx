// src/components/WebcamRecorder.jsx
import React, { useRef, useEffect, useState } from 'react';

const WebcamRecorder = ({ isRecording, onVideoSave }) => {
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const [recordedChunks, setRecordedChunks] = useState([]);

  useEffect(() => {
    // Start webcam
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
        mediaRecorderRef.current = new MediaRecorder(stream);

        mediaRecorderRef.current.ondataavailable = (event) => {
          if (event.data.size > 0) {
            setRecordedChunks((prev) => [...prev, event.data]);
          }
        };

        mediaRecorderRef.current.onstop = () => {
          if (recordedChunks.length > 0) {
            const blob = new Blob(recordedChunks, { type: 'video/mp4' });
            onVideoSave(blob);
            setRecordedChunks([]);
          }
        };
      })
      .catch((err) => console.error('Webcam error:', err));

    return () => {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, [onVideoSave]);

  useEffect(() => {
    if (mediaRecorderRef.current) {
      if (isRecording && mediaRecorderRef.current.state !== 'recording') {
        mediaRecorderRef.current.start();
      } else if (!isRecording && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.pause();
      } else if (isRecording && mediaRecorderRef.current.state === 'paused') {
        mediaRecorderRef.current.resume();
      }
    }
  }, [isRecording]);

  return (
    <div className="w-full max-w-md mx-auto">
      <video ref={videoRef} autoPlay className="w-full rounded-lg shadow-md" />
    </div>
  );
};

export default WebcamRecorder;