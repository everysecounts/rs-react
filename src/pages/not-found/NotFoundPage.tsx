import { Link } from 'react-router';

import styles from './NotFoundPage.module.css';

function NotFoundPage() {
  return (
    <>
      <title>404 - Not Found</title>

      <main className={styles.page}>
        <Link className={styles.button} to="/">
          Return to Home
        </Link>
      </main>
    </>
  );
}

export { NotFoundPage };
