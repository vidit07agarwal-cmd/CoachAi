import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LuBrainCircuit } from 'react-icons/lu';
import styles from './AuthCard.module.css';

export default function AuthCard({ eyebrow, title, subtitle, children, footer }) {
  return (
    <div className={styles.page}>
      <div className={styles.bgBlobLeft} aria-hidden="true" />
      <div className={styles.bgBlobRight} aria-hidden="true" />

      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>
            <LuBrainCircuit size={20} />
          </span>
          <span className={styles.logoText}>
            Coach<span className={styles.logoAccent}>AI</span>
          </span>
        </Link>

        {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}

        <div className={styles.body}>{children}</div>

        {footer && <div className={styles.footer}>{footer}</div>}
      </motion.div>
    </div>
  );
}
