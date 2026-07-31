import styles from './Loader.module.css';

export function Loader({ size = 28, label }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.spinner} style={{ width: size, height: size }} />
      {label && <span className={styles.label}>{label}</span>}
    </div>
  );
}

export function Skeleton({ width = '100%', height = 16, radius = 6, className }) {
  return <div className={styles.skeleton} style={{ width, height, borderRadius: radius }} />;
}

export function SkeletonTable({ rows = 5, cols = 5 }) {
  return (
    <div className={styles.skeletonTable}>
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className={styles.skeletonRow}>
          {Array.from({ length: cols }).map((_, c) => (
            <Skeleton key={c} height={14} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function ProgressBar({ value = 0, max = 100, variant = 'primary' }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className={styles.progressTrack}>
      <div className={styles.progressFill} data-variant={variant} style={{ width: `${pct}%` }} />
    </div>
  );
}

export default Loader;
