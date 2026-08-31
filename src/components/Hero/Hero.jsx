import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LuMic, LuArrowRight, LuCheck } from 'react-icons/lu';
import Button from '../Buttons/Button';
import StudioMockup from './StudioMockup';
import { heroFeatures } from './heroData';
import { ROUTES } from '../../utils/routes';
import styles from './Hero.module.css';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgGradient} aria-hidden="true" />
      <div className={styles.bgBlobLeft} aria-hidden="true" />
      <div className={styles.bgBlobRight} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <motion.span
            className={styles.badge}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <span className={styles.badgeDot} />
            v2.0 Model Live
          </motion.span>

          <motion.h1
            className={styles.title}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            Master the interview with <span className="text-gradient">AI Precision</span>
          </motion.h1>

          <motion.p
            className={styles.subtitle}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            Real-time feedback on your filler words, speaking pace, and STAR method delivery.
            Prepare confidently in your personal high-tech coaching studio.
          </motion.p>

          <motion.div
            className={styles.actions}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
          >
            <Button as={Link} to={ROUTES.PRACTICE} variant="primary" size="lg" icon={LuMic}>
              Start Practicing
            </Button>
            <Button
              as={Link}
              to={ROUTES.DASHBOARD}
              variant="secondary"
              size="lg"
              icon={LuArrowRight}
              iconPosition="right"
            >
              View Dashboard
            </Button>
          </motion.div>

          <motion.ul
            className={styles.featureList}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.4}
          >
            {heroFeatures.map((feature) => (
              <li key={feature.id} className={styles.featureItem}>
                <LuCheck className={styles.featureIcon} aria-hidden="true" />
                {feature.label}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <StudioMockup />
        </motion.div>
      </div>
    </section>
  );
}
