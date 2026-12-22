import { Link } from 'react-router';

import styles from './NotFoundPage.module.css';

function NotFoundPage() {
  return (
    <>
      <title>404 - Page Not Found</title>

      <main className={styles.page} aria-labelledby="not-found-title">
        <p className={styles.code}>404</p>
        <h1 id="not-found-title">Page Not Found</h1>
        <p className={styles.message}>
          The page you are looking for doesn&apos;t exist or may have been moved.
        </p>
        <Link className={styles.button} to="/?page=1">
          Back to Characters
        </Link>
      </main>
    </>
  );
}

export { NotFoundPage };
