/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

import { Outlet, useLocation } from 'react-router';

import { Header } from '@/components/Header';

import styles from './App.module.css';

function App() {
  const { pathname } = useLocation();

  const pageTitle =
    pathname === '/'
      ? 'Rick and Morty | Catalog'
      : pathname.startsWith('/character/')
        ? 'Character Details'
        : 'Rick and Morty | About';

  return (
    <>
      <title>{pageTitle}</title>

      <div className={styles.app}>
        <Header />

        <main className={styles.main}>
          <div className={styles.container}>
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
}

export { App };
