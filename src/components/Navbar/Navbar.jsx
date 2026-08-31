import { Link } from 'react-router-dom';
import { LuBrainCircuit } from 'react-icons/lu';
import Button from '../Buttons/Button';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} aria-label="CoachAI home">
          <span className={styles.logoIcon}>
            <LuBrainCircuit size={20} />
          </span>
          <span className={styles.logoText}>
            Coach<span className={styles.logoAccent}>AI</span>
          </span>
        </Link>

        <div className={styles.actions}>
          <Link to="/login" className={styles.loginLink}>
            Log in
          </Link>
          <Button as={Link} to="/dashboard" variant="primary" size="md">
            Dashboard
          </Button>
        </div>
      </div>
    </header>
  );
}
