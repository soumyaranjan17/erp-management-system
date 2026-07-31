import { forwardRef } from 'react';
import styles from '../Input/FormField.module.css';
import { classNames } from '../../../utils/helpers';

const Textarea = forwardRef(function Textarea(
  { label, error, hint, required, className, style, ...rest }, ref
) {
  return (
    <div className={classNames(styles.field, className)} style={style}>
      {label && <label className={styles.label}>{label}{required && <span className={styles.required}>*</span>}</label>}
      <textarea ref={ref} className={classNames(styles.textarea, error && styles.error)} {...rest} />
      {error && <div className={styles.errorMsg}>{error}</div>}
      {!error && hint && <div className={styles.hint}>{hint}</div>}
    </div>
  );
});

export default Textarea;
