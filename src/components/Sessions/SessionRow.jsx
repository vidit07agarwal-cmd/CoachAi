import { LuFileText, LuTrash2, LuClock } from 'react-icons/lu';
import Tag from '../Cards/Tag';
import { formatDateShort, formatDuration } from '../../utils/formatters';
import styles from './SessionRow.module.css';

function scoreClass(score) {
  if (score >= 80) return styles.scoreHigh;
  if (score >= 65) return styles.scoreMid;
  return styles.scoreLow;
}

export default function SessionRow({ session, onViewTranscript, onDelete }) {
  return (
    <div className={styles.row}>
      <div className={styles.mainInfo}>
        <div className={styles.topLine}>
          <span className={styles.date}>{formatDateShort(session.date)}</span>
          <Tag label={session.category} variant="category" />
          <Tag label={`Diff: ${session.difficulty}`} variant="difficulty" />
          {!session.isReal && <Tag label="Sample" variant="neutral" uppercase={false} />}
        </div>
        <p className={styles.question}>{session.question}</p>
        <span className={styles.duration}>
          <LuClock size={13} /> {formatDuration(session.durationSeconds)}
        </span>
      </div>

      <div className={styles.scoreBlock}>
        <span className={`${styles.score} ${scoreClass(session.score)}`}>{session.score}</span>
        <span className={styles.scoreLabel}>score</span>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.actionBtn}
          onClick={() => onViewTranscript(session)}
          aria-label="View transcript"
          title="View transcript"
        >
          <LuFileText size={16} />
        </button>
        <button
          className={`${styles.actionBtn} ${styles.deleteBtn}`}
          onClick={() => onDelete(session)}
          aria-label="Delete session"
          title="Delete session"
        >
          <LuTrash2 size={16} />
        </button>
      </div>
    </div>
  );
}
