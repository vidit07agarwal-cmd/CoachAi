import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CategoryCard,
  QuestionListItem,
  QuestionFilters,
  QuestionDetailModal,
  questionBank,
  questionCategories,
  getRandomQuestion,
} from '../../components/Questions';
import useBookmarks from '../../hooks/useBookmarks';
import styles from './Questions.module.css';

export default function Questions() {
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const [activeCategory, setActiveCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const categoryCounts = useMemo(() => {
    return questionCategories.reduce((acc, cat) => {
      acc[cat] = questionBank.filter((q) => q.category === cat).length;
      return acc;
    }, {});
  }, []);

  const filteredQuestions = useMemo(() => {
    return questionBank.filter((q) => {
      if (activeCategory && q.category !== activeCategory) return false;
      if (difficulty !== 'All' && q.difficulty !== difficulty) return false;
      if (showBookmarkedOnly && !isBookmarked(q.id)) return false;
      if (searchTerm.trim() && !q.question.toLowerCase().includes(searchTerm.trim().toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [activeCategory, difficulty, showBookmarkedOnly, searchTerm, isBookmarked]);

  const handleCategoryClick = (category) => {
    setActiveCategory((prev) => (prev === category ? null : category));
  };

  const handleRandomQuestion = () => {
    const q = getRandomQuestion();
    setSelectedQuestion(q);
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Question Bank</h1>
        <p className={styles.subtitle}>Explore and prepare for different interview scenarios.</p>
      </div>

      <div className={styles.categoryGrid}>
        {questionCategories.map((category, index) => (
          <CategoryCard
            key={category}
            category={category}
            count={categoryCounts[category]}
            isActive={activeCategory === category}
            onClick={() => handleCategoryClick(category)}
            index={index}
          />
        ))}
      </div>

      <QuestionFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        difficulty={difficulty}
        onDifficultyChange={setDifficulty}
        showBookmarkedOnly={showBookmarkedOnly}
        onToggleBookmarkedOnly={() => setShowBookmarkedOnly((prev) => !prev)}
        onRandomQuestion={handleRandomQuestion}
      />

      <div className={styles.listSection}>
        <div className={styles.listHeader}>
          <h2 className={styles.listTitle}>
            {activeCategory ? `${activeCategory} Questions` : 'All Questions'}
          </h2>
          <span className={styles.resultCount}>{filteredQuestions.length} results</span>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No questions match your filters.</p>
          </div>
        ) : (
          <motion.div className={styles.list} layout>
            {filteredQuestions.map((item) => (
              <QuestionListItem
                key={item.id}
                item={item}
                isBookmarked={isBookmarked(item.id)}
                onToggleBookmark={toggleBookmark}
                onSelect={setSelectedQuestion}
              />
            ))}
          </motion.div>
        )}
      </div>

      <QuestionDetailModal
        question={selectedQuestion}
        isOpen={Boolean(selectedQuestion)}
        onClose={() => setSelectedQuestion(null)}
        isBookmarked={selectedQuestion ? isBookmarked(selectedQuestion.id) : false}
        onToggleBookmark={toggleBookmark}
      />
    </div>
  );
}
