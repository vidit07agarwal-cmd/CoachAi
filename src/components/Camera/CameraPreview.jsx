import { useEffect, useRef, useState } from 'react';
import { LuVideoOff, LuMaximize, LuMinimize, LuRefreshCw, LuCaptions, LuCircleAlert } from 'react-icons/lu';
import styles from './CameraPreview.module.css';

export default function CameraPreview({
  videoRef,
  isEnabled,
  isLoading,
  error,
  onDisableCamera,
  onSwitchCamera,
  canSwitchCamera,
  showCaptions,
  onToggleCaptions,
  isRecording,
  elapsedLabel,
  liveTag,
  overlay,
  mirrored = true,
  children,
}) {
  const containerRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleChange);
    return () => document.removeEventListener('fullscreenchange', handleChange);
  }, []);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  return (
    <div ref={containerRef} className={styles.container}>
      <video
        ref={videoRef}
        className={`${styles.video} ${mirrored ? styles.mirrored : ''}`}
        autoPlay
        playsInline
        muted
        aria-label="Camera preview"
      />

      {!isEnabled && !isLoading && (
        <div className={styles.placeholder}>
          <LuVideoOff size={36} />
          <p>{error ? error : 'Camera is currently disabled'}</p>
        </div>
      )}

      {isLoading && (
        <div className={styles.placeholder}>
          <span className={styles.spinner} aria-hidden="true" />
          <p>Requesting camera access…</p>
        </div>
      )}

      {isEnabled && (
        <>
          <div className={styles.topBar}>
            <span className={styles.timerBadge}>
              <span className={isRecording ? styles.recDotActive : styles.recDot} />
              {elapsedLabel}
            </span>

            {liveTag && <span className={styles.liveTag}>{liveTag}</span>}

            <div className={styles.topControls}>
              {canSwitchCamera && (
                <button
                  className={styles.iconBtn}
                  onClick={onSwitchCamera}
                  aria-label="Switch camera"
                  title="Switch camera"
                >
                  <LuRefreshCw size={16} />
                </button>
              )}
              <button
                className={styles.iconBtn}
                onClick={onDisableCamera}
                aria-label="Disable camera"
                title="Disable camera"
              >
                <LuVideoOff size={16} />
              </button>
              <button
                className={styles.iconBtn}
                onClick={toggleFullscreen}
                aria-label="Toggle fullscreen"
                title="Fullscreen"
              >
                {isFullscreen ? <LuMinimize size={16} /> : <LuMaximize size={16} />}
              </button>
              <button
                className={`${styles.iconBtn} ${showCaptions ? styles.iconBtnActive : ''}`}
                onClick={onToggleCaptions}
                aria-label="Toggle captions"
                title="Toggle captions"
                aria-pressed={showCaptions}
              >
                <LuCaptions size={16} />
              </button>
            </div>
          </div>

          {overlay}
        </>
      )}

      {children}
    </div>
  );
}

export function CameraErrorNote({ message }) {
  if (!message) return null;
  return (
    <p className={styles.errorNote} role="alert">
      <LuCircleAlert size={16} />
      {message}
    </p>
  );
}
