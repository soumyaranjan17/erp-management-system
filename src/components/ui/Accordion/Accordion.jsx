import { useState } from 'react';
import { MdExpandMore } from 'react-icons/md';
import styles from './Accordion.module.css';
import { classNames } from '../../../utils/helpers';

export default function Accordion({ items, allowMultiple = false, defaultOpen = [] }) {
  const [open, setOpen] = useState(defaultOpen);

  function toggle(key) {
    setOpen((prev) => {
      if (prev.includes(key)) return prev.filter((k) => k !== key);
      return allowMultiple ? [...prev, key] : [key];
    });
  }

  return (
    <div className={styles.accordion}>
      {items.map((item) => {
        const isOpen = open.includes(item.key);
        return (
          <div key={item.key} className={styles.item}>
            <button className={styles.header} onClick={() => toggle(item.key)}>
              <span>{item.title}</span>
              <MdExpandMore size={20} className={classNames(styles.chevron, isOpen && styles.rotated)} />
            </button>
            {isOpen && <div className={classNames(styles.content, 'fade-in')}>{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
