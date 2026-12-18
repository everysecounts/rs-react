import { Link, NavLink, useLocation } from 'react-router';
import type { Location } from 'react-router';

import styles from './Header.module.css';

interface NavigationState {
  charactersReturnTo?: unknown;
  from?: unknown;
}

function isInternalPath(value: unknown): value is string {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//');
}

function getNavigationState(state: unknown): NavigationState {
  return (state as NavigationState | null) ?? {};
}

function getPreviousCharactersPage(state: NavigationState): string {
  if (isInternalPath(state.charactersReturnTo)) return state.charactersReturnTo;
  if (isInternalPath(state.from)) return state.from;
  return '/';
}

function getCurrentCharactersPage(location: Location, state: NavigationState): string {
  if (location.pathname === '/') {
    return `${location.pathname}${location.search}${location.hash}`;
  }

  if (location.pathname.startsWith('/character/') && isInternalPath(state.from)) {
    return state.from;
  }

  return '/';
}

function getNavLinkClassName(isActive: boolean): string {
  return isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;
}

function Header() {
  const location = useLocation();
  const navigationState = getNavigationState(location.state);
  const previousCharactersPage = getPreviousCharactersPage(navigationState);
  const currentCharactersPage = getCurrentCharactersPage(location, navigationState);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo} aria-label="Rick and Morty — first page">
          <span className={styles.logoMark}>R</span>
          <span>Rick and Morty</span>
        </Link>

        <nav aria-label="Main navigation" className={styles.navigation}>
          <NavLink
            className={() =>
              getNavLinkClassName(
                location.pathname === '/' || location.pathname.startsWith('/character/'),
              )
            }
            to={previousCharactersPage}
            onClick={(event) => {
              if (location.pathname === '/' || location.pathname.startsWith('/character/')) {
                event.preventDefault();
              }
            }}
            end
          >
            Characters
          </NavLink>

          <NavLink
            className={({ isActive }) => getNavLinkClassName(isActive)}
            to="/about"
            state={{ charactersReturnTo: currentCharactersPage }}
          >
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export { Header };
