import { useId } from 'react';
import styles from './ToggleSwitch.module.css';

export default function ToggleSwitch({ label, description, checked, onChange, disabled = false }) {
  const id = useId();

  return (
    <div className={styles.row}>
      <div className={styles.textCol}>
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
        {description && <p className={styles.description}>{description}</p>}
      </div>

      <button
        id={id}
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        className={`${styles.track} ${checked ? styles.trackChecked : ''}`}
        onClick={() => onChange(!checked)}
      >
        <span className={`${styles.thumb} ${checked ? styles.thumbChecked : ''}`} />
      </button>
    </div>
  );
}
