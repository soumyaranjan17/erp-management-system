import { forwardRef, useState } from 'react';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import styles from './FormField.module.css';
import { classNames } from '../../../utils/helpers';

const Input = forwardRef(function Input(
  { label, error, hint, icon: Icon, type = 'text', required, className, style, ...rest }, ref
) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword ? (show ? 'text' : 'password') : type;

  return (
    <div className={classNames(styles.field, className)} style={style}>
      {label && <label className={styles.label}>{label}{required && <span className={styles.required}>*</span>}</label>}
      <div className={styles.inputWrap}>
        {Icon && <span className={styles.leadIcon}><Icon size={16} /></span>}
        <input
          ref={ref}
          type={resolvedType}
          className={classNames(styles.input, Icon && styles.hasIcon, error && styles.error)}
          {...rest}
        />
        {isPassword && (
          <button type="button" className={styles.toggleBtn} onClick={() => setShow((s) => !s)} tabIndex={-1}>
            {show ? <MdVisibilityOff size={18} /> : <MdVisibility size={18} />}
          </button>
        )}
      </div>
      {error && <div className={styles.errorMsg}>{error}</div>}
      {!error && hint && <div className={styles.hint}>{hint}</div>}
    </div>
  );
});

export default Input;
