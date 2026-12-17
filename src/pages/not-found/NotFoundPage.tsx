import { Link } from 'react-router';

import styles from './NotFoundPage.module.css';

function NotFoundPage() {
  return (
    <>
      <title>404 - Not Found</title>

      <main className={styles.page}>
        <h1>Page not found</h1>
        <Link className={styles.button} to="/?page=1">
          Return to Home
        </Link>
      </main>
    </>
  );
}

export { NotFoundPage };
