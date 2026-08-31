import { Link } from 'react-router-dom';
import { LuArrowRight } from 'react-icons/lu';
import Tag from '../Cards/Tag';
import { ROUTES } from '../../utils/routes';
import { formatDateShort } from '../../utils/formatters';
import styles from './RecentSessionsTable.module.css';

function scoreClass(score) {
  if (score >= 80) return styles.scoreHigh;
  if (score >= 65) return styles.scoreMid;
  return styles.scoreLow;
}

export default function RecentSessionsTable({ sessions }) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Recent Sessions</h3>
        <Link to={ROUTES.SESSIONS} className={styles.viewAll}>
          View All <LuArrowRight size={16} />
        </Link>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Question</th>
              <th>Category</th>
              <th>Score</th>
              <th aria-label="Action" />
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => (
              <tr key={session.id}>
                <td className={styles.dateCell}>{formatDateShort(session.date)}</td>
                <td className={styles.questionCell}>{session.question}</td>
                <td>
                  <Tag label={session.category} variant="category" />
                </td>
                <td>
                  <span className={`${styles.score} ${scoreClass(session.score)}`}>
                    {session.score}
                  </span>
                </td>
                <td className={styles.actionCell}>
                  <Link
                    to={ROUTES.SESSIONS}
                    className={styles.actionLink}
                    aria-label={`View session: ${session.question}`}
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
