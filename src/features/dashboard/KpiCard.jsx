import { MdArrowUpward, MdArrowDownward } from 'react-icons/md';
import Card from '../../components/ui/Card/Card';
import styles from './Dashboard.module.css';

export default function KpiCard({ icon: Icon, label, value, delta, deltaPositive = true, color = 'primary' }) {
  return (
    <Card className={styles.kpiCard} hoverLift>
      <div className={styles.kpiTop}>
        <div className={styles.kpiIcon} data-color={color}><Icon size={20} /></div>
        {delta && (
          <span className={`${styles.delta} ${deltaPositive ? styles.up : styles.down}`}>
            {deltaPositive ? <MdArrowUpward size={13} /> : <MdArrowDownward size={13} />}
            {delta}
          </span>
        )}
      </div>
      <div className={styles.kpiValue}>{value}</div>
      <div className={styles.kpiLabel}>{label}</div>
    </Card>
  );
}
