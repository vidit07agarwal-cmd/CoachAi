import { useCallback, useEffect, useRef, useState } from 'react';
import { requestCameraStream, listVideoInputDevices, stopStream } from '../services/cameraService';

/**
 * useMediaStream
 * Manages the camera video element lifecycle: enable/disable, device
 * switching (front/back or multiple webcams), and permission errors.
 */
export default function useMediaStream() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [isEnabled, setIsEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [devices, setDevices] = useState([]);
  const [activeDeviceId, setActiveDeviceId] = useState(null);

  const attachStream = useCallback((stream) => {
    streamRef.current = stream;
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, []);

  const enableCamera = useCallback(
    async (deviceId) => {
      setIsLoading(true);
      setError('');
      try {
        const stream = await requestCameraStream({ deviceId });
        attachStream(stream);
        setIsEnabled(true);

        const track = stream.getVideoTracks()[0];
        setActiveDeviceId(track?.getSettings()?.deviceId || deviceId || null);

        const videoDevices = await listVideoInputDevices();
        setDevices(videoDevices);
      } catch (err) {
        setError(
          err?.name === 'NotAllowedError'
            ? 'Camera permission was denied. Enable it in your browser settings.'
            : err?.message || 'Unable to access the camera.'
        );
        setIsEnabled(false);
      } finally {
        setIsLoading(false);
      }
    },
    [attachStream]
  );

  const disableCamera = useCallback(() => {
    stopStream(streamRef.current);
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setIsEnabled(false);
  }, []);

  const switchCamera = useCallback(async () => {
    if (devices.length < 2) return;
    const currentIndex = devices.findIndex((d) => d.deviceId === activeDeviceId);
    const next = devices[(currentIndex + 1) % devices.length];
    stopStream(streamRef.current);
    await enableCamera(next.deviceId);
  }, [devices, activeDeviceId, enableCamera]);

  useEffect(() => {
    return () => stopStream(streamRef.current);
  }, []);

  return {
    videoRef,
    isEnabled,
    isLoading,
    error,
    devices,
    enableCamera,
    disableCamera,
    switchCamera,
    getStream: () => streamRef.current,
  };
}
