import styles from './TelemetryCard.module.css';

export default function TelemetryCard({ label, value, target, statusLabel, statusVariant }) {
  return (
    <div className={styles.card}>
      <div className={styles.row}>
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>{value}</span>
      </div>
      <div className={styles.footer}>
        <span className={styles.target}>Target: {target}</span>
        {statusLabel && (
          <span className={`${styles.status} ${styles[statusVariant] || ''}`}>{statusLabel}</span>
        )}
      </div>
    </div>
  );
}
