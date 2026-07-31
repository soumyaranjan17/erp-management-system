import styles from './Badge.module.css';
import { classNames } from '../../../utils/helpers';

export function Badge({ children, variant = 'default', className }) {
  return <span className={classNames(styles.badge, styles[variant], className)}>{children}</span>;
}

const STATUS_MAP = {
  active: 'success', paid: 'success', completed: 'success', delivered: 'success', accepted: 'success', approved: 'success', confirmed: 'success', received: 'success',
  inactive: 'default', draft: 'default', cancelled: 'danger', rejected: 'danger', bounced: 'danger', overdue: 'danger',
  pending: 'warning', unpaid: 'warning', 'partially paid': 'warning', processing: 'info', sent: 'info', 'in transit': 'info', expired: 'default', reimbursed: 'info', dispatched: 'info', inspected: 'info',
};

export function StatusBadge({ status }) {
  if (!status) return <span>-</span>;
  const key = String(status).toLowerCase();
  const variant = STATUS_MAP[key] || 'default';
  return <Badge variant={variant}>{status}</Badge>;
}

export default Badge;
