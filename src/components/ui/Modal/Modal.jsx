import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MdClose } from 'react-icons/md';
import styles from './Modal.module.css';
import Button from '../Button/Button';

export default function Modal({
  open, onClose, title, children, footer, size = 'md', closeOnOverlay = true,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className={styles.overlay} onMouseDown={(e) => { if (closeOnOverlay && e.target === e.currentTarget) onClose?.(); }}>
      <div className={`${styles.modal} ${styles[size]} scale-in`}>
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <button className={styles.closeBtn} onClick={onClose}><MdClose size={20} /></button>
        </div>
        <div className={styles.body}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>,
    document.body
  );
}

export function ModalFooter({ onCancel, onConfirm, confirmLabel = 'Save', cancelLabel = 'Cancel', loading, confirmVariant = 'primary' }) {
  return (
    <>
      <Button variant="secondary" onClick={onCancel}>{cancelLabel}</Button>
      <Button variant={confirmVariant} onClick={onConfirm} loading={loading}>{confirmLabel}</Button>
    </>
  );
}

export function ConfirmModal({ open, onClose, onConfirm, title = 'Are you sure?', message, loading, variant = 'danger', confirmLabel = 'Delete' }) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="sm"
      footer={<ModalFooter onCancel={onClose} onConfirm={onConfirm} confirmLabel={confirmLabel} confirmVariant={variant} loading={loading} />}>
      <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-sm)' }}>{message}</p>
    </Modal>
  );
}
