import { MdCheckCircle, MdError, MdWarning, MdInfo, MdClose } from 'react-icons/md';
import { useState } from 'react';
import styles from './Alert.module.css';

const ICONS = { success: MdCheckCircle, danger: MdError, warning: MdWarning, info: MdInfo };

export default function Alert({ variant = 'info', title, children, dismissible = false }) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  const Icon = ICONS[variant];
  return (
    <div className={`${styles.alert} ${styles[variant]}`} role="alert">
      <Icon size={18} className={styles.icon} />
      <div className={styles.content}>
        {title && <div className={styles.title}>{title}</div>}
        {children && <div className={styles.text}>{children}</div>}
      </div>
      {dismissible && (
        <button className={styles.close} onClick={() => setVisible(false)}><MdClose size={16} /></button>
      )}
    </div>
  );
}
