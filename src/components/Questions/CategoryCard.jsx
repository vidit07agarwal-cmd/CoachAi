import { motion } from 'framer-motion';
import { LuUsers, LuBriefcase, LuCompass, LuCode } from 'react-icons/lu';
import styles from './CategoryCard.module.css';

const iconByCategory = {
  Behavioral: LuUsers,
  HR: LuBriefcase,
  Situational: LuCompass,
  Technical: LuCode,
};

const colorClassByCategory = {
  Behavioral: styles.behavioral,
  HR: styles.hr,
  Situational: styles.situational,
  Technical: styles.technical,
};

export default function CategoryCard({ category, count, isActive, onClick, index = 0 }) {
  const Icon = iconByCategory[category] || LuUsers;

  return (
    <motion.button
      className={`${styles.card} ${isActive ? styles.active : ''}`}
      onClick={onClick}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      aria-pressed={isActive}
    >
      <span className={`${styles.iconWrapper} ${colorClassByCategory[category] || ''}`}>
        <Icon size={22} />
      </span>
      <span className={styles.name}>{category}</span>
      <span className={styles.count}>{count} questions</span>
    </motion.button>
  );
}
