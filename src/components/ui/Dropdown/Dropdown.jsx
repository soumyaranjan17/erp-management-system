import { useEffect, useRef, useState } from 'react';
import styles from './Dropdown.module.css';
import { classNames } from '../../../utils/helpers';

export default function Dropdown({ trigger, children, align = 'right', width = 200 }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div className={styles.wrap} ref={ref}>
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <div className={classNames(styles.menu, styles[align], 'scale-in')} style={{ width }} onClick={() => setOpen(false)}>
          {children}
        </div>
      )}
    </div>
  );
}

export function DropdownItem({ icon: Icon, children, danger, ...rest }) {
  return (
    <button className={classNames(styles.item, danger && styles.danger)} {...rest}>
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}

export function DropdownDivider() {
  return <div className={styles.divider} />;
}
