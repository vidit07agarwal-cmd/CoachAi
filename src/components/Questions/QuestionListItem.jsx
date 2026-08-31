import { LuBookmark } from 'react-icons/lu';
import Tag from '../Cards/Tag';
import styles from './QuestionListItem.module.css';

export default function QuestionListItem({ item, isBookmarked, onToggleBookmark, onSelect }) {
  return (
    <div className={styles.row} onClick={() => onSelect(item)} role="button" tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onSelect(item); }}
    >
      <button
        className={`${styles.bookmarkBtn} ${isBookmarked ? styles.bookmarked : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleBookmark(item.id);
        }}
        aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
        aria-pressed={isBookmarked}
      >
        <LuBookmark size={17} fill={isBookmarked ? 'currentColor' : 'none'} />
      </button>

      <p className={styles.question}>{item.question}</p>

      <div className={styles.tags}>
        <Tag label={`Diff: ${item.difficulty}`} variant="difficulty" />
        <Tag label={item.category} variant="category" />
      </div>
    </div>
  );
}
