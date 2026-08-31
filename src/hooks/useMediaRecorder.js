import { useCallback, useRef, useState, useEffect } from 'react';
import { createRecorder, downloadBlob } from '../services/recordingService';

export const RECORDING_STATUS = {
  IDLE: 'idle',
  RECORDING: 'recording',
  PAUSED: 'paused',
  STOPPED: 'stopped',
};

export default function useMediaRecorder() {
  const recorderRef = useRef(null);
  const timerRef = useRef(null);

  const [status, setStatus] = useState(RECORDING_STATUS.IDLE);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [recordedUrl, setRecordedUrl] = useState(null);
  const [error, setError] = useState('');

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = () => {
    clearTimer();
    timerRef.current = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
  };

  const start = useCallback((stream) => {
    if (!stream) {
      setError('No media stream available to record.');
      return;
    }
    setError('');
    setRecordedBlob(null);
    setRecordedUrl(null);
    setElapsedSeconds(0);

    try {
      const recorder = createRecorder(stream, {
        onStop: (blob) => {
          setRecordedBlob(blob);
          setRecordedUrl(URL.createObjectURL(blob));
        },
        onError: (err) => setError(err?.message || 'Recording failed.'),
      });
      recorderRef.current = recorder;
      recorder.start(1000);
      setStatus(RECORDING_STATUS.RECORDING);
      startTimer();
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const pause = useCallback(() => {
    if (recorderRef.current?.state === 'recording') {
      recorderRef.current.pause();
      setStatus(RECORDING_STATUS.PAUSED);
      clearTimer();
    }
  }, []);

  const resume = useCallback(() => {
    if (recorderRef.current?.state === 'paused') {
      recorderRef.current.resume();
      setStatus(RECORDING_STATUS.RECORDING);
      startTimer();
    }
  }, []);

  const stop = useCallback(() => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
    setStatus(RECORDING_STATUS.STOPPED);
    clearTimer();
  }, []);

  const reset = useCallback(() => {
    clearTimer();
    setStatus(RECORDING_STATUS.IDLE);
    setElapsedSeconds(0);
    setRecordedBlob(null);
    setRecordedUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    recorderRef.current = null;
  }, []);

  const download = useCallback(
    (filename = `coachai-practice-${Date.now()}.webm`) => {
      if (recordedBlob) downloadBlob(recordedBlob, filename);
    },
    [recordedBlob]
  );

  useEffect(() => () => clearTimer(), []);

  return {
    status,
    elapsedSeconds,
    recordedUrl,
    error,
    start,
    pause,
    resume,
    stop,
    reset,
    download,
    isRecording: status === RECORDING_STATUS.RECORDING,
    isPaused: status === RECORDING_STATUS.PAUSED,
  };
}
