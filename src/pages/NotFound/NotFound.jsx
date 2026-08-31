import { Link } from 'react-router-dom';
import Button from '../../components/Buttons/Button';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <div className={styles.wrapper}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.text}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Button as={Link} to="/" variant="primary" size="md">
        Back to home
      </Button>
    </div>
  );
}
