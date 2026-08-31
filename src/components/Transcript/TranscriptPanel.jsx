import { useEffect, useRef } from 'react';
import { LuCopy, LuDownload, LuTrash2 } from 'react-icons/lu';
import { useToast } from '../../context/ToastContext';
import styles from './TranscriptPanel.module.css';

export default function TranscriptPanel({ finalText, interimText, wordCount, onClear }) {
  const scrollRef = useRef(null);
  const { showToast } = useToast();
  const hasContent = Boolean(finalText || interimText);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [finalText, interimText]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(finalText);
      showToast('Transcript copied to clipboard.', 'success');
    } catch {
      showToast('Could not copy transcript.', 'error');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([finalText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `coachai-transcript-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.wordCount}>{wordCount} words</span>
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={handleCopy}
            disabled={!hasContent}
            aria-label="Copy transcript"
            title="Copy transcript"
          >
            <LuCopy size={15} />
          </button>
          <button
            className={styles.actionBtn}
            onClick={handleDownload}
            disabled={!hasContent}
            aria-label="Download transcript"
            title="Download transcript"
          >
            <LuDownload size={15} />
          </button>
          <button
            className={styles.actionBtn}
            onClick={onClear}
            disabled={!hasContent}
            aria-label="Clear transcript"
            title="Clear transcript"
          >
            <LuTrash2 size={15} />
          </button>
        </div>
      </div>

      <div className={styles.body} ref={scrollRef}>
        {hasContent ? (
          <p className={styles.text}>
            {finalText}
            {interimText && <span className={styles.interim}> {interimText}</span>}
          </p>
        ) : (
          <p className={styles.placeholder}>Transcript will appear here once you start recording.</p>
        )}
      </div>
    </div>
  );
}
