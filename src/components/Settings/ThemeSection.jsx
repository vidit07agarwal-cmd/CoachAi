import { LuSun, LuMoon } from 'react-icons/lu';
import { useTheme } from '../../context/ThemeContext';
import SettingsSection from './SettingsSection';
import styles from './ThemeSection.module.css';

export default function ThemeSection() {
  const { theme, setTheme } = useTheme();

  return (
    <SettingsSection title="Appearance" description="Choose how CoachAI looks on your device.">
      <div className={styles.options}>
        <button
          className={`${styles.optionCard} ${theme === 'light' ? styles.optionActive : ''}`}
          onClick={() => setTheme('light')}
          aria-pressed={theme === 'light'}
        >
          <LuSun size={20} />
          <span>Light</span>
        </button>
        <button
          className={`${styles.optionCard} ${theme === 'dark' ? styles.optionActive : ''}`}
          onClick={() => setTheme('dark')}
          aria-pressed={theme === 'dark'}
        >
          <LuMoon size={20} />
          <span>Dark</span>
        </button>
      </div>
    </SettingsSection>
  );
}
