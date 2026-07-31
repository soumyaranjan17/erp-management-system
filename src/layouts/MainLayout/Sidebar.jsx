import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { MdExpandMore, MdSearch, MdChevronLeft } from 'react-icons/md';
import styles from './Sidebar.module.css';
import { menu } from '../../constants/menu';
import { useUI } from '../../context/UIContext';
import { classNames } from '../../utils/helpers';

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, mobileSidebarOpen, setMobileSidebarOpen } = useUI();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [openGroups, setOpenGroups] = useState(() =>
    menu.filter((m) => m.children?.some((c) => location.pathname.startsWith(c.path))).map((m) => m.label)
  );

  function toggleGroup(label) {
    setOpenGroups((prev) => (prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]));
  }

  const q = query.trim().toLowerCase();
  const filteredMenu = q
    ? menu
        .map((item) => {
          if (item.children) {
            const children = item.children.filter((c) => c.label.toLowerCase().includes(q));
            if (item.label.toLowerCase().includes(q) || children.length) return { ...item, children: children.length ? children : item.children };
            return null;
          }
          return item.label.toLowerCase().includes(q) ? item : null;
        })
        .filter(Boolean)
    : menu;

  return (
    <>
      {mobileSidebarOpen && <div className={styles.mobileOverlay} onClick={() => setMobileSidebarOpen(false)} />}
      <aside className={classNames(styles.sidebar, sidebarCollapsed && styles.collapsed, mobileSidebarOpen && styles.mobileOpen)}>
        {!sidebarCollapsed && (
          <div className={styles.searchWrap}>
            <MdSearch size={16} />
            <input placeholder="Search menu..." value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        )}

        <nav className={styles.nav}>
          {filteredMenu.map((item) => {
            const Icon = item.icon;
            if (item.children) {
              const isOpen = openGroups.includes(item.label) || !!q;
              const isActiveGroup = item.children.some((c) => location.pathname.startsWith(c.path));
              return (
                <div key={item.label} className={styles.group}>
                  <button
                    className={classNames(styles.groupHeader, isActiveGroup && styles.groupActive)}
                    onClick={() => toggleGroup(item.label)}
                    title={sidebarCollapsed ? item.label : undefined}
                  >
                    <Icon size={19} className={styles.icon} />
                    {!sidebarCollapsed && <span className={styles.label}>{item.label}</span>}
                    {!sidebarCollapsed && (
                      <MdExpandMore size={16} className={classNames(styles.chevron, isOpen && styles.chevronOpen)} />
                    )}
                  </button>
                  {isOpen && !sidebarCollapsed && (
                    <div className={styles.submenu}>
                      {item.children.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          className={({ isActive }) => classNames(styles.subLink, isActive && styles.subLinkActive)}
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => classNames(styles.link, isActive && styles.linkActive)}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <Icon size={19} className={styles.icon} />
                {!sidebarCollapsed && <span className={styles.label}>{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        <button className={styles.collapseBtn} onClick={toggleSidebar}>
          <MdChevronLeft size={18} className={sidebarCollapsed ? styles.chevronOpen : ''} />
          {!sidebarCollapsed && <span>Collapse</span>}
        </button>
      </aside>
    </>
  );
}
