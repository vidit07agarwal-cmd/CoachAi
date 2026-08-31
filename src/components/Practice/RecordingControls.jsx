import { LuMic, LuPause, LuPlay, LuSquare, LuRotateCcw, LuDownload } from 'react-icons/lu';
import Button from '../Buttons/Button';
import styles from './RecordingControls.module.css';

export default function RecordingControls({
  status,
  onStart,
  onPause,
  onResume,
  onStop,
  onRestart,
  onDownload,
  disabled,
}) {
  if (status === 'idle') {
    return (
      <div className={styles.wrapper}>
        <Button variant="primary" size="lg" icon={LuMic} onClick={onStart} disabled={disabled} fullWidth>
          Start Recording
        </Button>
      </div>
    );
  }

  if (status === 'recording' || status === 'paused') {
    return (
      <div className={styles.wrapper}>
        <div className={styles.controlsRow}>
          {status === 'recording' ? (
            <Button variant="secondary" size="md" icon={LuPause} onClick={onPause}>
              Pause
            </Button>
          ) : (
            <Button variant="secondary" size="md" icon={LuPlay} onClick={onResume}>
              Resume
            </Button>
          )}
          <Button variant="danger" size="md" icon={LuSquare} onClick={onStop}>
            Stop
          </Button>
        </div>
      </div>
    );
  }

  // stopped
  return (
    <div className={styles.wrapper}>
      <div className={styles.controlsRow}>
        <Button variant="secondary" size="md" icon={LuRotateCcw} onClick={onRestart}>
          Restart
        </Button>
        <Button variant="primary" size="md" icon={LuDownload} onClick={onDownload}>
          Download Recording
        </Button>
      </div>
    </div>
  );
}
