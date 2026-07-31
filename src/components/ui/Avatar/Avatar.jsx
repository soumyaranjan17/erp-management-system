import styles from './Avatar.module.css';
import { classNames } from '../../../utils/helpers';

const COLORS = ['#2563EB', '#22C55E', '#F59E0B', '#EF4444', '#06B6D4', '#8B5CF6', '#EC4899'];

function colorFor(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return COLORS[Math.abs(hash) % COLORS.length];
}

export default function Avatar({ name = '', size = 34, src, className }) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
  if (src) {
    return <img src={src} alt={name} className={classNames(styles.avatar, className)} style={{ width: size, height: size }} />;
  }
  return (
    <div
      className={classNames(styles.avatar, styles.initials, className)}
      style={{ width: size, height: size, background: colorFor(name), fontSize: size * 0.38 }}
      title={name}
    >
      {initials || '?'}
    </div>
  );
}
