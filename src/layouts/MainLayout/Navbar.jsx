import { useNavigate } from 'react-router-dom';
import {
  MdMenu, MdNotificationsNone, MdMailOutline, MdLanguage, MdKeyboardArrowDown,
  MdPerson, MdSettings, MdLogout, MdSearch,
} from 'react-icons/md';
import styles from './Navbar.module.css';
import { useUI } from '../../context/UIContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Avatar from '../../components/ui/Avatar/Avatar';
import Dropdown, { DropdownItem, DropdownDivider } from '../../components/ui/Dropdown/Dropdown';
import { Badge } from '../../components/ui/Badge/Badge';

const NOTIFICATIONS = [
  { id: 1, text: 'Low stock alert: A4 Copier Paper (8 left)', time: '10 min ago' },
  { id: 2, text: 'Invoice INV-3299 is overdue', time: '2 hrs ago' },
  { id: 3, text: 'New sales order SO-2041 received', time: '5 hrs ago' },
];

export default function Navbar() {
  const { toggleSidebar, setMobileSidebarOpen } = useUI();
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    toast.info('You have been logged out');
    navigate('/login');
  }

  return (
    <header className={styles.navbar}>
      <div className={styles.left}>
        <button className={styles.iconBtn} onClick={() => { toggleSidebar(); setMobileSidebarOpen((v) => !v); }} aria-label="Toggle sidebar">
          <MdMenu size={22} />
        </button>
        <div className={styles.brand}>
          <div className={styles.logoMark}>N</div>
          <span className={styles.brandName}>Nexus<span className={styles.brandAccent}>ERP</span></span>
        </div>
      </div>

      <div className={styles.center}>
        <div className={styles.globalSearch}>
          <MdSearch size={17} />
          <input placeholder="Search customers, invoices, products..." />
        </div>
      </div>

      <div className={styles.right}>
        <Dropdown
          trigger={<button className={styles.iconBtn}><MdLanguage size={20} /></button>}
          align="right" width={140}
        >
          <DropdownItem>English</DropdownItem>
          <DropdownItem>हिंदी</DropdownItem>
          <DropdownItem>ଓଡ଼ିଆ</DropdownItem>
        </Dropdown>

        <Dropdown
          trigger={<button className={styles.iconBtn}><MdMailOutline size={20} /><span className={styles.dot} /></button>}
          align="right" width={260}
        >
          <div className={styles.menuHeader}>Messages</div>
          <DropdownItem>Priya Nair sent you a message</DropdownItem>
          <DropdownItem>Rohit Verma commented on INV-3300</DropdownItem>
        </Dropdown>

        <Dropdown
          trigger={<button className={styles.iconBtn}><MdNotificationsNone size={20} /><span className={styles.dot} /></button>}
          align="right" width={300}
        >
          <div className={styles.menuHeader}>Notifications <Badge variant="danger">{NOTIFICATIONS.length}</Badge></div>
          {NOTIFICATIONS.map((n) => (
            <div key={n.id} className={styles.notifItem}>
              <p>{n.text}</p>
              <span>{n.time}</span>
            </div>
          ))}
        </Dropdown>

        <Dropdown
          trigger={
            <button className={styles.profileBtn}>
              <Avatar name={user?.name || 'User'} size={32} />
              <span className={styles.profileName}>{user?.name?.split(' ')[0]}</span>
              <MdKeyboardArrowDown size={16} />
            </button>
          }
          align="right" width={200}
        >
          <div className={styles.menuHeader}>{user?.name}<br /><span className={styles.roleText}>{user?.role}</span></div>
          <DropdownDivider />
          <DropdownItem icon={MdPerson} onClick={() => navigate('/settings/profile')}>Profile</DropdownItem>
          <DropdownItem icon={MdSettings} onClick={() => navigate('/settings/company')}>Settings</DropdownItem>
          <DropdownDivider />
          <DropdownItem icon={MdLogout} danger onClick={handleLogout}>Logout</DropdownItem>
        </Dropdown>
      </div>
    </header>
  );
}
