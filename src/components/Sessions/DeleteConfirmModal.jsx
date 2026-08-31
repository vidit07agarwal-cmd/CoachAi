import Modal from '../Modal';
import Button from '../Buttons/Button';
import styles from './DeleteConfirmModal.module.css';

export default function DeleteConfirmModal({ session, isOpen, onClose, onConfirm }) {
  if (!session) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete session?">
      <p className={styles.text}>
        This will permanently remove <strong>"{session.question}"</strong> from your session
        history. This action cannot be undone.
      </p>
      <div className={styles.actions}>
        <Button variant="secondary" size="md" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" size="md" onClick={() => onConfirm(session)}>
          Delete session
        </Button>
      </div>
    </Modal>
  );
}
