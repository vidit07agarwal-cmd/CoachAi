import { LuRefreshCw } from 'react-icons/lu';
import Tag from '../Cards/Tag';
import styles from './QuestionCard.module.css';

export default function QuestionCard({ question, onRefresh }) {
  return (
    <div className={styles.card}>
      <div className={styles.tagsRow}>
        <Tag label={question.category} variant="category" />
        <Tag label={question.difficulty} variant="difficulty" />
        <button
          className={styles.refreshBtn}
          onClick={onRefresh}
          aria-label="Get a new random question"
          title="New question"
        >
          <LuRefreshCw size={16} />
        </button>
      </div>
      <p className={styles.question}>{question.question}</p>
    </div>
  );
}
