/**
 * Microphone access wrapper. Kept in its own module (rather than folded
 * into cameraService) because mic and camera permissions/lifecycles are
 * toggled independently in the Practice Studio UI.
 */

export async function requestMicStream() {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('Microphone access is not supported in this browser.');
  }
  return navigator.mediaDevices.getUserMedia({ audio: true, video: false });
}

export function stopMicStream(stream) {
  stream?.getTracks().forEach((track) => track.stop());
}

export function setStreamMuted(stream, muted) {
  stream?.getAudioTracks().forEach((track) => {
    track.enabled = !muted;
  });
}
