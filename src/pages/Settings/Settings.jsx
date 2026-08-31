import { useState } from 'react';
import { LuSave } from 'react-icons/lu';
import {
  ProfileSection,
  PracticePreferencesSection,
  DevicePreferencesSection,
  NotificationsSection,
  ThemeSection,
} from '../../components/Settings';
import Button from '../../components/Buttons/Button';
import useSettings from '../../hooks/useSettings';
import useLocalStorage from '../../hooks/useLocalStorage';
import { useToast } from '../../context/ToastContext';
import { STORAGE_KEYS } from '../../utils/storage';
import styles from './Settings.module.css';

export default function Settings() {
  const { settings, setSettings } = useSettings();
  const [profile, setProfile] = useLocalStorage(STORAGE_KEYS.PROFILE, null);
  const { showToast } = useToast();

  const [draft, setDraft] = useState({
    displayName: profile?.displayName || settings.displayName,
    email: profile?.email || settings.email,
    ...settings,
  });
  const [isSaving, setIsSaving] = useState(false);

  const updateDraft = (key, value) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    setSettings(draft);
    setProfile((prev) => ({
      ...(prev || {}),
      displayName: draft.displayName,
      email: draft.email,
    }));

    setIsSaving(false);
    showToast('Settings saved successfully.', 'success');
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Settings</h1>
        <p className={styles.subtitle}>Manage your account and preferences.</p>
      </div>

      <div className={styles.sections}>
        <ProfileSection
          displayName={draft.displayName}
          email={draft.email}
          onChangeDisplayName={(val) => updateDraft('displayName', val)}
          onChangeEmail={(val) => updateDraft('email', val)}
        />

        <ThemeSection />

        <PracticePreferencesSection settings={draft} onUpdate={updateDraft} />

        <DevicePreferencesSection settings={draft} onUpdate={updateDraft} />

        <NotificationsSection settings={draft} onUpdate={updateDraft} />
      </div>

      <div className={styles.saveBar}>
        <Button variant="primary" size="lg" icon={LuSave} onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Saving…' : 'Save Changes'}
        </Button>
      </div>
    </div>
  );
}
