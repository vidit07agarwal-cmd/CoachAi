import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  SessionRow,
  SessionFilters,
  TranscriptPreviewModal,
  DeleteConfirmModal,
} from '../../components/Sessions';
import useSessions from '../../hooks/useSessions';
import { useToast } from '../../context/ToastContext';
import styles from './Sessions.module.css';

export default function Sessions() {
  const { sessions, deleteSession, getSessionTranscript } = useSessions();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date_desc');

  const [transcriptSession, setTranscriptSession] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredSessions = useMemo(() => {
    let list = sessions.filter((s) => {
      if (category !== 'All' && s.category !== category) return false;
      if (
        searchTerm.trim() &&
        !s.question.toLowerCase().includes(searchTerm.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      switch (sortBy) {
        case 'date_asc':
          return new Date(a.date) - new Date(b.date);
        case 'score_desc':
          return b.score - a.score;
        case 'score_asc':
          return a.score - b.score;
        case 'date_desc':
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });

    return list;
  }, [sessions, category, searchTerm, sortBy]);

  const handleConfirmDelete = (session) => {
    deleteSession(session);
    setDeleteTarget(null);
    showToast('Session deleted.', 'success');
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Session History</h1>
        <p className={styles.subtitle}>Review, replay, and manage your past practice sessions.</p>
      </div>

      <SessionFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        category={category}
        onCategoryChange={setCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <div className={styles.listHeader}>
        <span className={styles.resultCount}>{filteredSessions.length} sessions</span>
      </div>

      {filteredSessions.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No sessions match your filters.</p>
        </div>
      ) : (
        <motion.div className={styles.list} layout>
          {filteredSessions.map((session) => (
            <motion.div
              key={session.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <SessionRow
                session={session}
                onViewTranscript={setTranscriptSession}
                onDelete={setDeleteTarget}
              />
            </motion.div>
          ))}
        </motion.div>
      )}

      <TranscriptPreviewModal
        session={transcriptSession}
        transcript={transcriptSession ? getSessionTranscript(transcriptSession) : ''}
        isOpen={Boolean(transcriptSession)}
        onClose={() => setTranscriptSession(null)}
      />

      <DeleteConfirmModal
        session={deleteTarget}
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
