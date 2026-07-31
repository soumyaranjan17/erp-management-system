import { forwardRef } from 'react';
import styles from '../Input/FormField.module.css';

export const Checkbox = forwardRef(function Checkbox({ label, ...rest }, ref) {
  return (
    <label className={styles.checkRow}>
      <input ref={ref} type="checkbox" className={styles.checkbox} {...rest} />
      {label && <span>{label}</span>}
    </label>
  );
});

export const Radio = forwardRef(function Radio({ label, ...rest }, ref) {
  return (
    <label className={styles.checkRow}>
      <input ref={ref} type="radio" className={styles.radio} {...rest} />
      {label && <span>{label}</span>}
    </label>
  );
});

export function Switch({ checked, onChange, label }) {
  return (
    <label className={styles.checkRow} style={{ justifyContent: 'space-between' }}>
      {label && <span>{label}</span>}
      <button
        type="button"
        className={`${styles.switch} ${checked ? styles.on : ''}`}
        onClick={() => onChange?.(!checked)}
        aria-pressed={checked}
      >
        <span className={styles.switchKnob} />
      </button>
    </label>
  );
}

export default Checkbox;
