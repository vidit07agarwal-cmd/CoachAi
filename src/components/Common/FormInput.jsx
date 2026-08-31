import { useId, useState } from 'react';
import { LuEye, LuEyeOff } from 'react-icons/lu';
import styles from './FormInput.module.css';

export default function FormInput({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  touched,
  icon: Icon,
  placeholder,
  autoComplete,
  required = false,
}) {
  const id = useId();
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;
  const showError = Boolean(touched && error);

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && <span className={styles.required}> *</span>}
      </label>

      <div className={`${styles.inputWrapper} ${showError ? styles.inputError : ''}`}>
        {Icon && <Icon className={styles.icon} aria-hidden="true" />}

        <input
          id={id}
          name={name}
          type={inputType}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          onBlur={() => onBlur(name)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={styles.input}
          aria-invalid={showError}
          aria-describedby={showError ? `${id}-error` : undefined}
        />

        {isPassword && (
          <button
            type="button"
            className={styles.toggleBtn}
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <LuEyeOff size={18} /> : <LuEye size={18} />}
          </button>
        )}
      </div>

      {showError && (
        <p id={`${id}-error`} className={styles.errorText} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
