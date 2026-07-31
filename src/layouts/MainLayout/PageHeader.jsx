import Breadcrumb from '../../components/ui/Breadcrumb/Breadcrumb';
import styles from './PageHeader.module.css';

export default function PageHeader({ title, breadcrumb, actions, subtitle }) {
  return (
    <div className={styles.wrap}>
      <div>
        {breadcrumb && <Breadcrumb items={breadcrumb} />}
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
