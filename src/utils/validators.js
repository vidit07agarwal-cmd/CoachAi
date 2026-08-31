export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function getPasswordStrength(value) {
  if (!value) return { score: 0, label: '' };

  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value)) score += 1;
  if (/[0-9]/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;

  const labels = ['Weak', 'Fair', 'Good', 'Strong'];
  return { score, label: labels[Math.max(score - 1, 0)] };
}

/**
 * Validate a single field given a set of rule keys.
 * Returns an error message string, or '' if valid.
 */
export function validateField(name, value, formValues = {}) {
  switch (name) {
    case 'fullName':
      if (!value.trim()) return 'Full name is required.';
      if (value.trim().length < 2) return 'Full name is too short.';
      return '';

    case 'email':
      if (!value.trim()) return 'Email is required.';
      if (!isValidEmail(value)) return 'Enter a valid email address.';
      return '';

    case 'password':
      if (!value) return 'Password is required.';
      if (value.length < 8) return 'Password must be at least 8 characters.';
      return '';

    case 'confirmPassword':
      if (!value) return 'Please confirm your password.';
      if (value !== formValues.password) return 'Passwords do not match.';
      return '';

    case 'terms':
      if (!value) return 'You must accept the Terms of Service.';
      return '';

    default:
      return '';
  }
}

export function validateForm(values, fieldNames) {
  const errors = {};
  fieldNames.forEach((name) => {
    const error = validateField(name, values[name], values);
    if (error) errors[name] = error;
  });
  return errors;
}
