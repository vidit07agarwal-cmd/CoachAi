import useLocalStorage from './useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';

export const DEFAULT_SETTINGS = {
  displayName: 'Challenger',
  email: 'user@example.com',
  strictFillerDetection: true,
  showTimer: true,
  saveAudioRecording: false,
  autoEnableCamera: true,
  autoEnableMic: true,
  mirrorCameraPreview: true,
  continuousTranscription: true,
  emailNotifications: true,
  sessionReminders: false,
};

/**
 * useSettings
 * Single source of truth for user preferences, persisted to localStorage.
 * Consumed by the Practice Studio (filler sensitivity, timer visibility)
 * today, and fully editable from the Settings page (built in a later phase).
 */
export default function useSettings() {
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...(prev || DEFAULT_SETTINGS), [key]: value }));
  };

  return { settings: settings || DEFAULT_SETTINGS, setSettings, updateSetting };
}
