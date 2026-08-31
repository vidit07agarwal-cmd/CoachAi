import { LuBookmark, LuMic } from 'react-icons/lu';
import { useNavigate } from 'react-router-dom';
import Modal from '../Modal';
import Tag from '../Cards/Tag';
import Button from '../Buttons/Button';
import { setItem } from '../../utils/storage';
import { STORAGE_KEYS } from '../../utils/storage';
import { ROUTES } from '../../utils/routes';
import styles from './QuestionDetailModal.module.css';

export default function QuestionDetailModal({ question, isOpen, onClose, isBookmarked, onToggleBookmark }) {
  const navigate = useNavigate();

  if (!question) return null;

  const handlePracticeNow = () => {
    setItem(STORAGE_KEYS.SELECTED_QUESTION, question);
    navigate(ROUTES.PRACTICE);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Question details">
      <div className={styles.tagsRow}>
        <Tag label={question.category} variant="category" />
        <Tag label={`Diff: ${question.difficulty}`} variant="difficulty" />
      </div>

      <p className={styles.question}>{question.question}</p>

      <p className={styles.hint}>
        Practice this question live in the studio with real-time speech and pacing feedback.
      </p>

      <div className={styles.actions}>
        <button
          className={`${styles.bookmarkBtn} ${isBookmarked ? styles.bookmarkActive : ''}`}
          onClick={() => onToggleBookmark(question.id)}
        >
          <LuBookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
          {isBookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>
        <Button variant="primary" size="md" icon={LuMic} onClick={handlePracticeNow}>
          Practice this question
        </Button>
      </div>
    </Modal>
  );
}
