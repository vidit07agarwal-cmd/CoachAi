import { useCallback, useEffect, useRef, useState } from 'react';
import { requestMicStream, stopMicStream, setStreamMuted } from '../services/microphoneService';

export default function useMicrophone() {
  const streamRef = useRef(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState('');

  const enableMic = useCallback(async () => {
    setError('');
    try {
      const stream = await requestMicStream();
      streamRef.current = stream;
      setIsEnabled(true);
      setIsMuted(false);
    } catch (err) {
      setError(
        err?.name === 'NotAllowedError'
          ? 'Microphone permission was denied. Enable it in your browser settings.'
          : err?.message || 'Unable to access the microphone.'
      );
      setIsEnabled(false);
    }
  }, []);

  const disableMic = useCallback(() => {
    stopMicStream(streamRef.current);
    streamRef.current = null;
    setIsEnabled(false);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      setStreamMuted(streamRef.current, next);
      return next;
    });
  }, []);

  useEffect(() => {
    return () => stopMicStream(streamRef.current);
  }, []);

  return {
    isEnabled,
    isMuted,
    error,
    enableMic,
    disableMic,
    toggleMute,
    getStream: () => streamRef.current,
  };
}
