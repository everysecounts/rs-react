import { NavLink } from 'react-router';

import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <nav aria-label="Main navigation" className={styles.navigation}>
          <NavLink
            className={({ isActive }) =>
              isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
            }
            to="/"
            end
          >
            Characters
          </NavLink>

          <NavLink
            className={({ isActive }) =>
              isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
            }
            to="/about"
          >
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export { Header };
