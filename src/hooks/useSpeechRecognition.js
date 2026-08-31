import { useCallback, useEffect, useRef, useState } from 'react';
import { getTranscriptProvider, isTranscriptionSupported } from '../services/speechService';

export default function useSpeechRecognition() {
  const providerRef = useRef(null);
  const shouldRestartRef = useRef(false);

  const [finalText, setFinalText] = useState('');
  const [interimText, setInterimText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState('');
  const supported = isTranscriptionSupported();

  useEffect(() => {
    providerRef.current = getTranscriptProvider({
      onResult: ({ finalText: f, interimText: i }) => {
        setFinalText(f);
        setInterimText(i);
      },
      onError: (err) => setError(err),
      onEnd: () => {
        // Browser SpeechRecognition auto-stops after a pause in speech.
        // Restart automatically while the user is still "listening" so
        // continuous dictation feels uninterrupted.
        if (shouldRestartRef.current) {
          providerRef.current.start();
        } else {
          setIsListening(false);
        }
      },
    });

    return () => {
      shouldRestartRef.current = false;
      providerRef.current?.abort();
    };
  }, []);

  const start = useCallback(() => {
    if (!supported) {
      setError('Live transcription is not supported in this browser. Try Chrome or Edge.');
      return;
    }
    setError('');
    shouldRestartRef.current = true;
    setIsListening(true);
    providerRef.current?.start();
  }, [supported]);

  const stop = useCallback(() => {
    shouldRestartRef.current = false;
    providerRef.current?.stop();
    setIsListening(false);
  }, []);

  const clear = useCallback(() => {
    setFinalText('');
    setInterimText('');
    providerRef.current?.reset?.();
  }, []);

  const fullTranscript = `${finalText}${interimText ? ` ${interimText}` : ''}`.trim();

  return {
    finalText,
    interimText,
    fullTranscript,
    isListening,
    error,
    supported,
    start,
    stop,
    clear,
  };
}
