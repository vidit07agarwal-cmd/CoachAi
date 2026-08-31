import { LuSearch, LuArrowDownWideNarrow } from 'react-icons/lu';
import { questionCategories } from '../Questions/questionBankData';
import styles from './SessionFilters.module.css';

const SORT_OPTIONS = [
  { value: 'date_desc', label: 'Newest first' },
  { value: 'date_asc', label: 'Oldest first' },
  { value: 'score_desc', label: 'Highest score' },
  { value: 'score_asc', label: 'Lowest score' },
];

export default function SessionFilters({
  searchTerm,
  onSearchChange,
  category,
  onCategoryChange,
  sortBy,
  onSortChange,
}) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.searchBox}>
        <LuSearch size={18} className={styles.searchIcon} />
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Search sessions by question…"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search sessions"
        />
      </div>

      <select
        className={styles.select}
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        aria-label="Filter by category"
      >
        <option value="All">All categories</option>
        {questionCategories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <div className={styles.sortWrapper}>
        <LuArrowDownWideNarrow size={16} className={styles.sortIcon} />
        <select
          className={styles.select}
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort sessions"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
