import SettingsSection from './SettingsSection';
import ToggleSwitch from './ToggleSwitch';

export default function NotificationsSection({ settings, onUpdate }) {
  return (
    <SettingsSection title="Notifications" description="Choose what CoachAI keeps you posted on.">
      <ToggleSwitch
        label="Email Summaries"
        description="Get a weekly summary of your practice progress."
        checked={settings.emailNotifications}
        onChange={(val) => onUpdate('emailNotifications', val)}
      />
      <ToggleSwitch
        label="Practice Reminders"
        description="Gentle nudges to keep up your practice streak."
        checked={settings.sessionReminders}
        onChange={(val) => onUpdate('sessionReminders', val)}
      />
    </SettingsSection>
  );
}
