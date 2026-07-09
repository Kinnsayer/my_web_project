import { Outlet, NavLink } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import styles from "./Layout.module.css";

function Layout() {
  const isAuth = useAuthStore((s) => s.isAuthenticated);
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <NavLink to="/" className={styles.logo}>
            ⚡ Энерго.Сети
          </NavLink>
          <nav className={styles.nav}>
            <NavLink
              to="/tariffs"
              className={({ isActive }) =>
                isActive ? styles.navLinkActive : styles.navLink
              }
            >
              Тарифы
            </NavLink>
            <NavLink
              to={isAuth ? "/dashboard" : "/login"}
              className={({ isActive }) =>
                isActive ? styles.navLinkActive : styles.navLink
              }
            >
              Личный кабинет
            </NavLink>
            <NavLink
              to="/knowledge"
              className={({ isActive }) =>
                isActive ? styles.navLinkActive : styles.navLink
              }
            >
              База знаний
            </NavLink>
            <NavLink
              to="/contacts"
              className={({ isActive }) =>
                isActive ? styles.navLinkActive : styles.navLink
              }
            >
              Контакты
            </NavLink>
          </nav>
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Энерго.Сети</span>
        <span>8-800-350-67-67</span>
      </footer>

      {/* Плавающий телефон */}
      <a href="tel:88003506767" className={styles.floatingPhone}>
        📞 8-800-350-67-67
      </a>
    </div>
  );
}

export default Layout;
