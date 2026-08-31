import { useId } from 'react';
import { LuCheck } from 'react-icons/lu';
import styles from './Checkbox.module.css';

export default function Checkbox({ label, checked, onChange, error }) {
  const id = useId();

  return (
    <div className={styles.wrapper}>
      <label htmlFor={id} className={styles.label}>
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className={styles.nativeInput}
        />
        <span className={`${styles.box} ${checked ? styles.boxChecked : ''}`}>
          {checked && <LuCheck size={13} strokeWidth={3} />}
        </span>
        <span className={styles.text}>{label}</span>
      </label>
      {error && (
        <p className={styles.errorText} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
