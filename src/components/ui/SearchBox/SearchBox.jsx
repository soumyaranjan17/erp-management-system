import { MdSearch, MdClose } from 'react-icons/md';
import styles from './SearchBox.module.css';

export default function SearchBox({ value, onChange, placeholder = 'Search...', className }) {
  return (
    <div className={`${styles.wrap} ${className || ''}`}>
      <MdSearch size={17} className={styles.icon} />
      <input
        className={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button className={styles.clear} onClick={() => onChange('')}><MdClose size={15} /></button>
      )}
    </div>
  );
}
