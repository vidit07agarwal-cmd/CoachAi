import { motion } from 'framer-motion';
import styles from './MilestonesList.module.css';

const statusConfig = {
  achieved: { label: 'Achieved', className: 'achieved' },
  in_progress: { label: 'In Progress', className: 'inProgress' },
  locked: { label: 'Locked', className: 'locked' },
};

export default function MilestonesList({ milestones }) {
  return (
    <div className={styles.card}>
      <p className={styles.heading}>Milestones</p>

      <ul className={styles.list}>
        {milestones.map((milestone, index) => {
          const config = statusConfig[milestone.status] || statusConfig.locked;
          return (
            <motion.li
              key={milestone.id}
              className={styles.item}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.08 }}
            >
              <div>
                <p className={styles.itemLabel}>{milestone.label}</p>
                {milestone.progress && (
                  <p className={styles.itemProgress}>{milestone.progress}</p>
                )}
              </div>
              <span className={`${styles.statusBadge} ${styles[config.className]}`}>
                {config.label.toUpperCase()}
              </span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
