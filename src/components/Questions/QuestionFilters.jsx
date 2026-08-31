import { LuSearch, LuBookmark, LuShuffle } from 'react-icons/lu';
import Button from '../Buttons/Button';
import styles from './QuestionFilters.module.css';

const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];

export default function QuestionFilters({
  searchTerm,
  onSearchChange,
  difficulty,
  onDifficultyChange,
  showBookmarkedOnly,
  onToggleBookmarkedOnly,
  onRandomQuestion,
}) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.searchBox}>
        <LuSearch size={18} className={styles.searchIcon} />
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Search questions…"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search questions"
        />
      </div>

      <div className={styles.difficultyGroup} role="group" aria-label="Filter by difficulty">
        {DIFFICULTIES.map((level) => (
          <button
            key={level}
            className={`${styles.difficultyBtn} ${difficulty === level ? styles.difficultyActive : ''}`}
            onClick={() => onDifficultyChange(level)}
            aria-pressed={difficulty === level}
          >
            {level}
          </button>
        ))}
      </div>

      <button
        className={`${styles.bookmarkToggle} ${showBookmarkedOnly ? styles.bookmarkToggleActive : ''}`}
        onClick={onToggleBookmarkedOnly}
        aria-pressed={showBookmarkedOnly}
      >
        <LuBookmark size={16} fill={showBookmarkedOnly ? 'currentColor' : 'none'} />
        Bookmarked
      </button>

      <Button variant="secondary" size="md" icon={LuShuffle} onClick={onRandomQuestion}>
        Random
      </Button>
    </div>
  );
}
