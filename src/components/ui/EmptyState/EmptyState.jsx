import { MdInbox } from 'react-icons/md';
import styles from './EmptyState.module.css';
import Button from '../Button/Button';

export default function EmptyState({ icon: Icon = MdInbox, title = 'No records found', message, actionLabel, onAction }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.iconWrap}><Icon size={30} /></div>
      <h4 className={styles.title}>{title}</h4>
      {message && <p className={styles.message}>{message}</p>}
      {actionLabel && (
        <Button variant="primary" size="sm" onClick={onAction}>{actionLabel}</Button>
      )}
    </div>
  );
}
