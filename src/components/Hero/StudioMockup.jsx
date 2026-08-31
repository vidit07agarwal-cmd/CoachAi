import { motion } from 'framer-motion';
import { LuCircle, LuMic } from 'react-icons/lu';
import { heroStudioData } from './heroData';
import styles from './StudioMockup.module.css';

export default function StudioMockup() {
  const { timer, wpm, fillers, prompt } = heroStudioData;

  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0, y: 24, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Floating ambient glows behind the card */}
      <div className={styles.glowTop} aria-hidden="true" />
      <div className={styles.glowBottom} aria-hidden="true" />

      <div className={styles.card} role="img" aria-label="Live interview practice studio preview">
        <div className={styles.topBar}>
          <span className={styles.recBadge}>
            <LuCircle className={styles.recDot} />
            REC {timer}
          </span>

          <div className={styles.metricsStack}>
            <span className={styles.metricPill}>
              <span className={styles.metricLabel}>WPM</span>
              <span className={styles.metricValue}>{wpm}</span>
            </span>
            <span className={styles.metricPill}>
              <span className={styles.metricLabel}>FILLERS</span>
              <span className={styles.metricValue}>{fillers}</span>
            </span>
          </div>
        </div>

        <motion.div
          className={styles.promptBubble}
          initial={{ opacity: 0, scale: 0.92, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5, ease: 'easeOut' }}
        >
          <p className={styles.promptHeading}>{prompt.heading}</p>
          <p className={styles.promptTag}>{prompt.tag}</p>
        </motion.div>

        <div className={styles.bottomBar}>
          <motion.button
            className={styles.micButton}
            aria-label="Microphone (preview only)"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 0 0 0 rgba(139, 92, 246, 0.5)',
                '0 0 0 10px rgba(139, 92, 246, 0)',
              ],
            }}
            transition={{ boxShadow: { duration: 1.8, repeat: Infinity, ease: 'easeOut' } }}
          >
            <LuMic size={20} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
