import styles from './Button.module.css';
import { classNames } from '../../../utils/helpers';

export default function Button({
  children, variant = 'primary', size, icon: Icon, iconOnly = false,
  loading = false, block = false, className, type = 'button', ...rest
}) {
  return (
    <button
      type={type}
      className={classNames(
        styles.btn,
        styles[variant],
        size && styles[size],
        iconOnly && styles.icon,
        block && styles.block,
        className
      )}
      disabled={loading || rest.disabled}
      {...rest}
    >
      {loading ? <span className={styles.spinner} /> : Icon ? <Icon size={16} /> : null}
      {!iconOnly && children}
    </button>
  );
}
