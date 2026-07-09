import { NavLink, Outlet } from 'react-router-dom';
import styles from './DashboardLayout.module.css';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Главная', end: true },
  { to: '/dashboard/consumption', label: 'Потребление' },
  { to: '/dashboard/meters', label: 'Показания' },
  { to: '/dashboard/history', label: 'История' },
  { to: '/dashboard/settings', label: 'Настройки' },
];

function DashboardLayout() {
  return (
    <div className={styles.wrapper}>
      <aside className={styles.sidebar}>
        <nav className={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? styles.navItemActive : styles.navItem
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
