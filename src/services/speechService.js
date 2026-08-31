/**
 * speechService
 *
 * Provider-selection layer for live transcription. Today, only the
 * browser's built-in SpeechRecognition is implemented, so this simply
 * returns `createBrowserTranscriptProvider`. When a real STT backend
 * becomes available, add a new provider module (e.g. whisperProvider.js,
 * deepgramProvider.js) and switch it in here — `useSpeechRecognition`
 * and every component that consumes it stay unchanged.
 *
 * Example future usage:
 *   const PROVIDER = import.meta.env.VITE_TRANSCRIPT_PROVIDER || 'browser';
 *   if (PROVIDER === 'whisper') return createWhisperProvider(handlers);
 */

import { createBrowserTranscriptProvider, isBrowserSpeechRecognitionSupported } from './transcriptService';

export function getTranscriptProvider(handlers) {
  return createBrowserTranscriptProvider(handlers);
}

export function isTranscriptionSupported() {
  return isBrowserSpeechRecognitionSupported();
}
