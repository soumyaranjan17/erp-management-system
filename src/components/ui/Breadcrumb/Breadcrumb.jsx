import { Link } from 'react-router-dom';
import { MdChevronRight } from 'react-icons/md';
import styles from './Breadcrumb.module.css';

export default function Breadcrumb({ items }) {
  return (
    <nav className={styles.wrap} aria-label="breadcrumb">
      {items.map((item, i) => (
        <span key={i} className={styles.segment}>
          {item.path && i !== items.length - 1 ? (
            <Link to={item.path} className={styles.link}>{item.label}</Link>
          ) : (
            <span className={styles.current}>{item.label}</span>
          )}
          {i < items.length - 1 && <MdChevronRight size={14} className={styles.sep} />}
        </span>
      ))}
    </nav>
  );
}
