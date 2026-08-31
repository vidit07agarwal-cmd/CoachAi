import SettingsSection from './SettingsSection';
import ToggleSwitch from './ToggleSwitch';

export default function DevicePreferencesSection({ settings, onUpdate }) {
  return (
    <SettingsSection
      title="Camera & Microphone"
      description="Control how the Practice Studio uses your devices."
    >
      <ToggleSwitch
        label="Auto-enable Camera"
        description="Turn on your camera automatically when you open Practice Studio."
        checked={settings.autoEnableCamera}
        onChange={(val) => onUpdate('autoEnableCamera', val)}
      />
      <ToggleSwitch
        label="Auto-enable Microphone"
        description="Turn on your microphone automatically when you open Practice Studio."
        checked={settings.autoEnableMic}
        onChange={(val) => onUpdate('autoEnableMic', val)}
      />
      <ToggleSwitch
        label="Mirror Camera Preview"
        description="Flip your camera preview horizontally, like a mirror."
        checked={settings.mirrorCameraPreview}
        onChange={(val) => onUpdate('mirrorCameraPreview', val)}
      />
      <ToggleSwitch
        label="Continuous Live Transcription"
        description="Automatically restart speech recognition if the browser pauses it."
        checked={settings.continuousTranscription}
        onChange={(val) => onUpdate('continuousTranscription', val)}
      />
    </SettingsSection>
  );
}
