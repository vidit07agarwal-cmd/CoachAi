import Modal from '../Modal';
import Tag from '../Cards/Tag';
import styles from './TranscriptPreviewModal.module.css';

export default function TranscriptPreviewModal({ session, transcript, isOpen, onClose }) {
  if (!session) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Session transcript">
      <div className={styles.tagsRow}>
        <Tag label={session.category} variant="category" />
        <Tag label={`Diff: ${session.difficulty}`} variant="difficulty" />
      </div>

      <p className={styles.question}>{session.question}</p>

      <div className={styles.transcriptBox}>
        <p className={styles.transcriptText}>{transcript}</p>
      </div>
    </Modal>
  );
}
