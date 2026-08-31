/**
 * transcriptService — Browser Speech Recognition Provider
 *
 * This is the CURRENT implementation of live transcription, using the
 * browser-native SpeechRecognition / webkitSpeechRecognition API.
 * No external API, no backend, no network calls.
 *
 * It conforms to a small "provider" interface (start/stop/onResult/onError)
 * so that `services/speechService.js` can swap this out later for a real
 * network-based provider (OpenAI Whisper, AssemblyAI, Deepgram, Google
 * Speech, Azure Speech) without any change to hooks or UI components.
 */

function getSpeechRecognitionCtor() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

export function isBrowserSpeechRecognitionSupported() {
  return Boolean(getSpeechRecognitionCtor());
}

/**
 * createBrowserTranscriptProvider
 * @param {Object} handlers
 * @param {(payload: { finalText: string, interimText: string }) => void} handlers.onResult
 * @param {(error: string) => void} handlers.onError
 * @param {() => void} handlers.onEnd
 * @returns {{ start: Function, stop: Function, abort: Function }}
 */
export function createBrowserTranscriptProvider({ onResult, onError, onEnd } = {}) {
  const SpeechRecognitionCtor = getSpeechRecognitionCtor();

  if (!SpeechRecognitionCtor) {
    return {
      start: () => onError?.('Speech recognition is not supported in this browser.'),
      stop: () => {},
      abort: () => {},
    };
  }

  const recognition = new SpeechRecognitionCtor();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = 'en-US';

  let finalTextAccumulator = '';

  recognition.onresult = (event) => {
    let interimText = '';

    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const result = event.results[i];
      const transcriptChunk = result[0].transcript;

      if (result.isFinal) {
        finalTextAccumulator += `${transcriptChunk.trim()} `;
      } else {
        interimText += transcriptChunk;
      }
    }

    onResult?.({ finalText: finalTextAccumulator.trim(), interimText: interimText.trim() });
  };

  recognition.onerror = (event) => {
    if (event.error === 'no-speech' || event.error === 'aborted') return;
    onError?.(event.error);
  };

  recognition.onend = () => {
    onEnd?.();
  };

  return {
    start: () => {
      try {
        recognition.start();
      } catch {
        // Recognition may already be running; safe to ignore.
      }
    },
    stop: () => recognition.stop(),
    abort: () => recognition.abort(),
    reset: () => {
      finalTextAccumulator = '';
    },
  };
}
