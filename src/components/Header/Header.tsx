import { NavLink } from 'react-router';
import { ThemeToggle } from '@/components/ThemeToggle';
import styles from './Header.module.scss';

function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <NavLink className={styles.logo} to="/" aria-label="Mini-shop home">
          <span className={styles.logoMark}>M</span>
          <span>mini-shop</span>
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
          <NavLink className={styles.cartLink} to="/cart" aria-label="Shopping cart">
            Cart
          </NavLink>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export { Header };
