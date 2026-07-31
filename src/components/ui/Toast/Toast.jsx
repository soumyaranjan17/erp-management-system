import { MdCheckCircle, MdError, MdWarning, MdInfo, MdClose } from 'react-icons/md';
import styles from './Toast.module.css';

const ICONS = { success: MdCheckCircle, danger: MdError, warning: MdWarning, info: MdInfo };

export default function ToastContainer({ toasts, onDismiss }) {
  if (!toasts.length) return null;
  return (
    <div className={styles.container}>
      {toasts.map((t) => {
        const Icon = ICONS[t.type] || MdInfo;
        return (
          <div key={t.id} className={`${styles.toast} ${styles[t.type]} slide-up`}>
            <Icon size={18} />
            <span className={styles.msg}>{t.message}</span>
            <button className={styles.close} onClick={() => onDismiss(t.id)}><MdClose size={16} /></button>
          </div>
        );
      })}
    </div>
  );
}
