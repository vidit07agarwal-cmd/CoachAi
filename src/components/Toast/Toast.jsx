import { AnimatePresence, motion } from 'framer-motion';
import { LuCheck, LuX, LuInfo, LuTriangleAlert } from 'react-icons/lu';
import { useToast } from '../../context/ToastContext';
import styles from './Toast.module.css';

const iconByType = {
  success: LuCheck,
  error: LuTriangleAlert,
  info: LuInfo,
};

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div className={styles.container} aria-live="polite">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = iconByType[toast.type] || LuInfo;
          return (
            <motion.div
              key={toast.id}
              className={`${styles.toast} ${styles[toast.type] || ''}`}
              initial={{ opacity: 0, y: -12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
              role="status"
            >
              <Icon size={18} className={styles.icon} />
              <p className={styles.message}>{toast.message}</p>
              <button
                className={styles.closeBtn}
                onClick={() => removeToast(toast.id)}
                aria-label="Dismiss notification"
              >
                <LuX size={16} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
