import { useState } from 'react';
import styles from './Tooltip.module.css';

export default function Tooltip({ children, label, position = 'top' }) {
  const [show, setShow] = useState(false);
  return (
    <span
      className={styles.wrap}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && <span className={`${styles.tip} ${styles[position]}`}>{label}</span>}
    </span>
  );
}
