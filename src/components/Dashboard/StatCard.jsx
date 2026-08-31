import { motion } from 'framer-motion';
import useCountUp from '../../hooks/useCountUp';
import styles from './StatCard.module.css';

export default function StatCard({ label, value, suffix = '', icon: Icon, badge, highlight = false, index = 0 }) {
  const animatedValue = useCountUp(typeof value === 'number' ? value : 0);
  const displayValue = typeof value === 'number' ? animatedValue : value;

  return (
    <motion.div
      className={`${styles.card} ${highlight ? styles.highlight : ''}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        {Icon && (
          <span className={styles.iconWrapper}>
            <Icon size={18} />
          </span>
        )}
      </div>

      <div className={styles.valueRow}>
        <span className={styles.value}>
          {displayValue}
          {suffix}
        </span>
        {badge && <span className={styles.badge}>{badge}</span>}
      </div>
    </motion.div>
  );
}
