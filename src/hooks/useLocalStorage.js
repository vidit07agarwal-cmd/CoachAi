import { useCallback, useEffect, useState } from 'react';
import { getItem, setItem } from '../utils/storage';

/**
 * useLocalStorage
 * Drop-in replacement for useState that persists to localStorage.
 *
 * @param {string} key - storage key (use STORAGE_KEYS from utils/storage.js)
 * @param {*} initialValue - default value if nothing is stored yet
 * @returns {[value, setValue]}
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => getItem(key, initialValue));

  useEffect(() => {
    setItem(key, value);
  }, [key, value]);

  const updateValue = useCallback((next) => {
    setValue((prev) => (typeof next === 'function' ? next(prev) : next));
  }, []);

  return [value, updateValue];
}
