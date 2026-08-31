import { LuEye, LuActivity, LuCamera } from 'react-icons/lu';
import TelemetryCard from './TelemetryCard';
import styles from './TelemetryPanel.module.css';

function pickWpmStatus(wpm) {
  if (wpm === 0) return { label: '', variant: '' };
  if (wpm >= 100 && wpm <= 150) return { label: 'GOOD', variant: 'good' };
  if (wpm < 100) return { label: 'SLOW', variant: 'warn' };
  return { label: 'FAST', variant: 'warn' };
}

function pickFillerStatus(count) {
  if (count === 0) return { label: 'GOOD', variant: 'good' };
  if (count <= 5) return { label: 'OKAY', variant: 'warn' };
  return { label: 'HIGH', variant: 'bad' };
}

export default function TelemetryPanel({ wpm, fillerCount, starScore, faceAnalysis, confidenceLabel }) {
  const wpmStatus = pickWpmStatus(wpm);
  const fillerStatus = pickFillerStatus(fillerCount);

  const confidenceVariant =
    confidenceLabel === 'Excellent' || confidenceLabel === 'Good'
      ? styles.confidenceGood
      : confidenceLabel === 'Fair'
      ? styles.confidenceWarn
      : styles.confidenceBad;

  return (
    <aside className={styles.panel} aria-label="Live telemetry">
      <p className={styles.sectionHeading}>Live Telemetry</p>

      <div className={styles.cardStack}>
        <TelemetryCard
          label="Pace (WPM)"
          value={wpm}
          target="100–150"
          statusLabel={wpmStatus.label}
          statusVariant={wpmStatus.variant}
        />
        <TelemetryCard
          label="Filler Words"
          value={fillerCount}
          target="< 5"
          statusLabel={fillerStatus.label}
          statusVariant={fillerStatus.variant}
        />
        <TelemetryCard
          label="STAR Elements"
          value={`${starScore}/4`}
          target="4/4"
        />
      </div>

      <div className={styles.faceSection}>
        <p className={styles.sectionHeading}>
          <LuCamera size={14} /> Face Analysis
        </p>

        <div className={styles.faceRow}>
          <span className={styles.faceLabel}>
            <LuEye size={16} /> Eye Contact
          </span>
          <span
            className={`${styles.faceValue} ${
              faceAnalysis.eyeContact === 'Good' ? styles.faceGood : styles.faceWarn
            }`}
          >
            {faceAnalysis.eyeContact}
          </span>
        </div>
        <p className={styles.faceHint}>
          {faceAnalysis.eyeContact === 'Good' ? 'Well-framed and centered' : 'Try to look at the camera'}
        </p>

        <div className={styles.faceRow}>
          <span className={styles.faceLabel}>
            <LuActivity size={16} /> Composure
          </span>
          <span
            className={`${styles.faceValue} ${
              faceAnalysis.composure === 'Steady' ? styles.faceGood : styles.faceWarn
            }`}
          >
            {faceAnalysis.composure}
          </span>
        </div>
        <p className={styles.faceHint}>
          {faceAnalysis.composure === 'Steady' ? 'Nice and stable' : 'Reduce head movement'}
        </p>
      </div>

      <div className={styles.confidenceSection}>
        <p className={styles.sectionHeading}>Overall Confidence</p>
        <div className={`${styles.confidenceBadge} ${confidenceVariant}`}>
          {confidenceLabel.toUpperCase()}
        </div>
      </div>
    </aside>
  );
}
