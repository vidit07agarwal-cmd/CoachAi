import { motion } from 'framer-motion';
import styles from './Button.module.css';

/**
 * Polymorphic Button.
 * Pass `as={Link}` + `to="/path"` to render as a router link while
 * keeping all button visual variants and animations.
 */
export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  icon: Icon = null,
  iconPosition = 'left',
  fullWidth = false,
  className = '',
  children,
  disabled = false,
  type = 'button',
  ...rest
}) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : '',
    disabled ? styles.disabled : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className={styles.icon} aria-hidden="true" />}
      {children && <span>{children}</span>}
      {Icon && iconPosition === 'right' && <Icon className={styles.icon} aria-hidden="true" />}
    </>
  );

  const motionProps = disabled
    ? {}
    : {
        whileHover: { scale: 1.02 },
        whileTap: { scale: 0.98 },
      };

  if (Component !== 'button') {
    return (
      <motion.div style={{ display: fullWidth ? 'block' : 'inline-block' }} {...motionProps}>
        <Component className={classes} aria-disabled={disabled} {...rest}>
          {content}
        </Component>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      disabled={disabled}
      {...motionProps}
      {...rest}
    >
      {content}
    </motion.button>
  );
}
