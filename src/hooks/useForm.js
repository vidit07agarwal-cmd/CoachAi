import { useCallback, useState } from 'react';
import { validateField } from '../utils/validators';

/**
 * useForm
 * Lightweight controlled-form hook with per-field validation on blur/submit.
 *
 * @param {Object} initialValues
 * @param {string[]} fieldNames - names of fields to validate on submit
 */
export default function useForm(initialValues, fieldNames = []) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const handleBlur = useCallback(
    (name) => {
      setTouched((prev) => ({ ...prev, [name]: true }));
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, values[name], values),
      }));
    },
    [values]
  );

  const validateAll = useCallback(() => {
    const nextErrors = {};
    fieldNames.forEach((name) => {
      const error = validateField(name, values[name], values);
      if (error) nextErrors[name] = error;
    });
    setErrors(nextErrors);
    setTouched(
      fieldNames.reduce((acc, name) => ({ ...acc, [name]: true }), {})
    );
    return Object.keys(nextErrors).length === 0;
  }, [fieldNames, values]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { values, errors, touched, handleChange, handleBlur, validateAll, reset, setValues };
}
