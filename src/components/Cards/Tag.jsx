import { getCategoryKey } from '../../utils/categories';
import styles from './Tag.module.css';

/**
 * Tag
 * variant="category" colors itself based on the category label (Behavioral/HR/Situational/Technical).
 * variant="difficulty" renders a neutral outlined pill (used in Question Bank).
 * variant="neutral" is a plain gray pill.
 */
export default function Tag({ label, variant = 'category', uppercase = true }) {
  const categoryKey = variant === 'category' ? getCategoryKey(label) : null;

  const classes = [
    styles.tag,
    variant === 'category' ? styles[categoryKey] : '',
    variant === 'difficulty' ? styles.difficulty : '',
    variant === 'neutral' ? styles.neutral : '',
    uppercase ? styles.uppercase : '',
  ]
    .filter(Boolean)
    .join(' ');

  return <span className={classes}>{label}</span>;
}
