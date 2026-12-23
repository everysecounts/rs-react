import { Link } from 'react-router';
import styles from './NotFoundPage.module.scss';

function NotFoundPage() {
  return (
    <section className={styles.page}>
      <p className={styles.code}>404</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className={styles.link} to="/">
        Back to shop
      </Link>
    </section>
  );
}

export { NotFoundPage };
