import SettingsSection from './SettingsSection';
import ToggleSwitch from './ToggleSwitch';

export default function PracticePreferencesSection({ settings, onUpdate }) {
  return (
    <SettingsSection
      title="Practice Preferences"
      description="Customize your coaching studio experience."
    >
      <ToggleSwitch
        label="Strict Filler Word Detection"
        description="Increases sensitivity for minor stutters."
        checked={settings.strictFillerDetection}
        onChange={(val) => onUpdate('strictFillerDetection', val)}
      />
      <ToggleSwitch
        label="Show Timer"
        description="Display elapsed time during recording."
        checked={settings.showTimer}
        onChange={(val) => onUpdate('showTimer', val)}
      />
      <ToggleSwitch
        label="Save Audio Recording"
        description="Keep local audio files (browser only)."
        checked={settings.saveAudioRecording}
        onChange={(val) => onUpdate('saveAudioRecording', val)}
      />
    </SettingsSection>
  );
}
