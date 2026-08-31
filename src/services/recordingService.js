/**
 * recordingService
 * Wraps the browser MediaRecorder API. Returns a controller object rather
 * than a React hook so it can be unit-tested or reused outside React.
 * Use `hooks/useMediaRecorder.js` to consume this from components.
 */

const PREFERRED_MIME_TYPES = [
  'video/webm;codecs=vp9,opus',
  'video/webm;codecs=vp8,opus',
  'video/webm',
];

function pickSupportedMimeType() {
  if (typeof MediaRecorder === 'undefined') return '';
  return PREFERRED_MIME_TYPES.find((type) => MediaRecorder.isTypeSupported(type)) || '';
}

export function createRecorder(stream, { onDataAvailable, onStop, onError } = {}) {
  if (typeof MediaRecorder === 'undefined') {
    throw new Error('Recording is not supported in this browser.');
  }

  const mimeType = pickSupportedMimeType();
  const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
  const chunks = [];

  recorder.ondataavailable = (event) => {
    if (event.data && event.data.size > 0) {
      chunks.push(event.data);
      onDataAvailable?.(event.data);
    }
  };

  recorder.onstop = () => {
    const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
    onStop?.(blob);
  };

  recorder.onerror = (event) => onError?.(event.error || event);

  return recorder;
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
