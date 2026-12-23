import { Outlet } from 'react-router';
import { Header } from '@/components/Header';
import styles from './RootLayout.module.scss';

function RootLayout() {
  return (
    <div className={styles.appShell}>
      <Header />
      <main className={`container ${styles.main}`}>
        <Outlet />
      </main>
    </div>
  );
}

export { RootLayout };
