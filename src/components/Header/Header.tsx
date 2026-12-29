import { NavLink } from 'react-router';
import { ThemeToggle } from '@/components/ThemeToggle';
import { CartFlyout } from '@/components/Cart/CartFlyout';
import styles from './Header.module.scss';

function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <NavLink className={styles.logo} to="/" aria-label="Mini-shop home">
          <span className={styles.logoMark}>M</span>
          <span className={styles.logoText}>mini-shop</span>
        </NavLink>

        <nav className={styles.navigation} aria-label="Main navigation">
          <NavLink
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            to="/"
            end
          >
            Shop
          </NavLink>
          <NavLink
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            to="/about"
          >
            About
          </NavLink>
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />
          <CartFlyout />
        </div>
      </div>
    </header>
  );
}

export { Header };
