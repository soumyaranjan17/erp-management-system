import styles from './Card.module.css';
import { classNames } from '../../../utils/helpers';

export default function Card({ children, className, noPadding, hoverLift, ...rest }) {
  return (
    <div
      className={classNames(styles.card, noPadding && styles.noPadding, hoverLift && styles.hoverLift, className)}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, actions }) {
  return (
    <div className={styles.header}>
      <div>
        <h3 className={styles.title}>{title}</h3>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
