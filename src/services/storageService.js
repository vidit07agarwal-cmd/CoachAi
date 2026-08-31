import { getItem, setItem, STORAGE_KEYS } from '../utils/storage';

/**
 * storageService
 * Domain-specific persistence for practice sessions, transcripts, and
 * recording metadata. Sits on top of utils/storage.js so that once a
 * backend exists, these functions can be swapped for real API calls
 * (e.g. POST /sessions) while keeping the same function signatures.
 */

export function saveSessionResult(session) {
  const sessions = getItem(STORAGE_KEYS.SESSIONS, []);
  const updated = [session, ...sessions];
  setItem(STORAGE_KEYS.SESSIONS, updated);
  return updated;
}

export function getSavedSessions() {
  return getItem(STORAGE_KEYS.SESSIONS, []);
}

export function deleteSessionResult(sessionId) {
  const sessions = getItem(STORAGE_KEYS.SESSIONS, []);
  const updated = sessions.filter((s) => s.id !== sessionId);
  setItem(STORAGE_KEYS.SESSIONS, updated);
  return updated;
}

export function saveTranscript(sessionId, transcriptText) {
  const transcripts = getItem(STORAGE_KEYS.TRANSCRIPTS, {});
  transcripts[sessionId] = transcriptText;
  setItem(STORAGE_KEYS.TRANSCRIPTS, transcripts);
}

export function getTranscript(sessionId) {
  const transcripts = getItem(STORAGE_KEYS.TRANSCRIPTS, {});
  return transcripts[sessionId] || '';
}

export function saveRecordingMeta(meta) {
  const all = getItem(STORAGE_KEYS.RECORDINGS_META, []);
  setItem(STORAGE_KEYS.RECORDINGS_META, [meta, ...all]);
}
