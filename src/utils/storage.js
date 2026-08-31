/**
 * Thin, safe wrapper around localStorage.
 * All persisted app data (settings, theme, bookmarks, sessions, transcripts)
 * flows through these helpers so storage keys stay centralized and typos
 * don't silently break persistence.
 */

const PREFIX = 'coachai_';

export const STORAGE_KEYS = {
  THEME: `${PREFIX}theme`,
  SETTINGS: `${PREFIX}settings`,
  BOOKMARKS: `${PREFIX}bookmarks`,
  SESSIONS: `${PREFIX}sessions`,
  TRANSCRIPTS: `${PREFIX}transcripts`,
  RECORDINGS_META: `${PREFIX}recordings_meta`,
  AUTH_TOKEN: `${PREFIX}auth_token`,
  PROFILE: `${PREFIX}profile`,
  SELECTED_QUESTION: `${PREFIX}selected_question`,
};

export function getItem(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    console.warn(`[storage] Failed to read "${key}"`, error);
    return fallback;
  }
}

export function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`[storage] Failed to write "${key}"`, error);
    return false;
  }
}

export function removeItem(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.warn(`[storage] Failed to remove "${key}"`, error);
    return false;
  }
}

export function clearAllCoachAIData() {
  Object.values(STORAGE_KEYS).forEach((key) => removeItem(key));
}
