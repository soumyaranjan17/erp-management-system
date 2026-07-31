import { MdChevronLeft, MdChevronRight, MdFirstPage, MdLastPage } from 'react-icons/md';
import styles from './Pagination.module.css';

export default function Pagination({ page, totalPages, onPageChange, rowsPerPage, onRowsPerPageChange, totalCount }) {
  const start = totalCount === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const end = Math.min(page * rowsPerPage, totalCount);

  return (
    <div className={styles.wrap}>
      <div className={styles.info}>
        Showing <strong>{start}-{end}</strong> of <strong>{totalCount}</strong>
      </div>
      <div className={styles.rows}>
        <span>Rows per page</span>
        <select value={rowsPerPage} onChange={(e) => onRowsPerPageChange(Number(e.target.value))} className={styles.select}>
          {[10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>
      <div className={styles.controls}>
        <button className={styles.btn} disabled={page === 1} onClick={() => onPageChange(1)}><MdFirstPage size={18} /></button>
        <button className={styles.btn} disabled={page === 1} onClick={() => onPageChange(page - 1)}><MdChevronLeft size={18} /></button>
        <span className={styles.pageLabel}>Page {page} of {totalPages}</span>
        <button className={styles.btn} disabled={page === totalPages} onClick={() => onPageChange(page + 1)}><MdChevronRight size={18} /></button>
        <button className={styles.btn} disabled={page === totalPages} onClick={() => onPageChange(totalPages)}><MdLastPage size={18} /></button>
      </div>
    </div>
  );
}
