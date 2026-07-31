import { useState } from 'react';
import styles from './Tabs.module.css';
import { classNames } from '../../../utils/helpers';

export default function Tabs({ tabs, defaultTab, onChange, children }) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.key);

  function select(key) {
    setActive(key);
    onChange?.(key);
  }

  return (
    <div>
      <div className={styles.tabList} role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={classNames(styles.tab, active === tab.key && styles.active)}
            onClick={() => select(tab.key)}
            role="tab"
            aria-selected={active === tab.key}
          >
            {tab.icon && <tab.icon size={16} />}
            {tab.label}
            {tab.count != null && <span className={styles.count}>{tab.count}</span>}
          </button>
        ))}
      </div>
      <div className={styles.panel}>{typeof children === 'function' ? children(active) : children}</div>
    </div>
  );
}
