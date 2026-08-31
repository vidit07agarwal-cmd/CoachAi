import { motion } from 'framer-motion';
import { LuTrendingUp } from 'react-icons/lu';
import useCountUp from '../../hooks/useCountUp';
import styles from './ImprovementCard.module.css';

export default function ImprovementCard({ points }) {
  const animatedPoints = useCountUp(Math.abs(points));
  const isPositive = points >= 0;

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <p className={styles.label}>Improvement</p>

      <div className={styles.valueRow}>
        <span className={styles.value}>
          {isPositive ? '+' : '−'}
          {animatedPoints}
        </span>
        <LuTrendingUp size={22} className={styles.trendIcon} aria-hidden="true" />
      </div>

      <p className={styles.description}>
        Points gained in average score over your last few sessions. Keep pushing.
      </p>

      <div className={styles.sparkline} aria-hidden="true">
        <svg viewBox="0 0 120 40" preserveAspectRatio="none">
          <polyline
            points="0,32 20,26 40,28 60,18 80,20 100,8 120,4"
            fill="none"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="2.5"
          />
        </svg>
      </div>
    </motion.div>
  );
}
