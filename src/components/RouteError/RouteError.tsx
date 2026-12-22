import { isRouteErrorResponse, useRevalidator, useRouteError } from 'react-router';
import styles from './RouteError.module.css';

function RouteError() {
  const error = useRouteError();
  const revalidator = useRevalidator();

  const message = isRouteErrorResponse(error)
    ? error.status === 404
      ? 'The requested page or character was not found.'
      : error.statusText || 'The request could not be completed.'
    : error instanceof Error
      ? error.message
      : 'Something went wrong while loading this page.';

  return (
    <section className={styles.error} role="alert">
      <h1>Unable to load content</h1>
      <p>{message}</p>
      <button
        className={styles.retry}
        type="button"
        onClick={() => revalidator.revalidate()}
        disabled={revalidator.state === 'loading'}
      >
        {revalidator.state === 'loading' ? 'Retrying...' : 'Try again'}
      </button>
    </section>
  );
}

export { RouteError };
