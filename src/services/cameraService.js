/**
 * cameraService
 * Thin wrapper around the browser MediaDevices API for video.
 * Kept separate from components so that a future native/mobile wrapper
 * or a different capture strategy can replace this file without
 * touching any UI code.
 */

export async function requestCameraStream({ deviceId, facingMode = 'user' } = {}) {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('Camera access is not supported in this browser.');
  }

  const constraints = {
    video: deviceId
      ? { deviceId: { exact: deviceId } }
      : { facingMode, width: { ideal: 1280 }, height: { ideal: 720 } },
    audio: false,
  };

  return navigator.mediaDevices.getUserMedia(constraints);
}

export async function listVideoInputDevices() {
  if (!navigator.mediaDevices?.enumerateDevices) return [];
  const devices = await navigator.mediaDevices.enumerateDevices();
  return devices.filter((d) => d.kind === 'videoinput');
}

export function stopStream(stream) {
  stream?.getTracks().forEach((track) => track.stop());
}
