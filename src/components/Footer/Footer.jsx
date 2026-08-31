import { Link } from 'react-router-dom';
import { LuBrainCircuit } from 'react-icons/lu';
import styles from './Footer.module.css';

const footerLinks = [
  {
    heading: 'Product',
    links: [
      { label: 'Practice Studio', to: '/practice' },
      { label: 'Question Bank', to: '/questions' },
      { label: 'Progress Tracking', to: '/progress' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', to: '/' },
      { label: 'Careers', to: '/' },
      { label: 'Contact', to: '/' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/' },
      { label: 'Terms of Service', to: '/' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandCol}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>
              <LuBrainCircuit size={20} />
            </span>
            <span className={styles.logoText}>
              Coach<span className={styles.logoAccent}>AI</span>
            </span>
          </div>
          <p className={styles.tagline}>
            Master every interview with real-time AI coaching and feedback.
          </p>
        </div>

        {footerLinks.map((col) => (
          <div key={col.heading} className={styles.col}>
            <p className={styles.colHeading}>{col.heading}</p>
            <ul className={styles.colList}>
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className={styles.colLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.bottomBar}>
        <p>© {new Date().getFullYear()} CoachAI. All rights reserved.</p>
      </div>
    </footer>
  );
}
