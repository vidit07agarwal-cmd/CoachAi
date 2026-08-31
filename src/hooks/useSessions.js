import { useCallback, useMemo, useState } from 'react';
import { recentSessions as dummySessions } from '../components/Dashboard/dashboardData';
import { getSavedSessions, deleteSessionResult, getTranscript } from '../services/storageService';

/**
 * useSessions
 * Combines the static dummy session dataset with real sessions saved by
 * the Practice Studio (localStorage), sorted newest-first. Deleting a
 * dummy-seeded session simply hides it for this browser session; deleting
 * a real saved session actually removes it from localStorage.
 */
export default function useSessions() {
  const [hiddenDummyIds, setHiddenDummyIds] = useState([]);
  const [savedSessions, setSavedSessions] = useState(() => getSavedSessions());

  const allSessions = useMemo(() => {
    const merged = [
      ...savedSessions.map((s) => ({ ...s, isReal: true })),
      ...dummySessions
        .filter((s) => !hiddenDummyIds.includes(s.id))
        .map((s) => ({ ...s, isReal: false })),
    ];
    return merged.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [savedSessions, hiddenDummyIds]);

  const deleteSession = useCallback((session) => {
    if (session.isReal) {
      const updated = deleteSessionResult(session.id);
      setSavedSessions(updated);
    } else {
      setHiddenDummyIds((prev) => [...prev, session.id]);
    }
  }, []);

  const getSessionTranscript = useCallback((session) => {
    if (session.isReal) {
      return getTranscript(session.id) || 'No transcript was recorded for this session.';
    }
    return `"${session.question}"\n\nThis is a sample session — no live transcript was recorded. Practice this question in the studio to generate a real transcript.`;
  }, []);

  return { sessions: allSessions, deleteSession, getSessionTranscript };
}
