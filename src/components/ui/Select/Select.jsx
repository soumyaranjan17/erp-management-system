import { forwardRef } from 'react';
import styles from '../Input/FormField.module.css';
import { classNames } from '../../../utils/helpers';

const Select = forwardRef(function Select(
  { label, error, hint, required, options = [], placeholder = 'Select...', className, style, ...rest }, ref
) {
  return (
    <div className={classNames(styles.field, className)} style={style}>
      {label && <label className={styles.label}>{label}{required && <span className={styles.required}>*</span>}</label>}
      <select ref={ref} className={classNames(styles.select, error && styles.error)} {...rest}>
        <option value="">{placeholder}</option>
        {options.map((opt) => {
          const value = typeof opt === 'string' ? opt : opt.value;
          const text = typeof opt === 'string' ? opt : opt.label;
          return <option key={value} value={value}>{text}</option>;
        })}
      </select>
      {error && <div className={styles.errorMsg}>{error}</div>}
      {!error && hint && <div className={styles.hint}>{hint}</div>}
    </div>
  );
});

export default Select;
