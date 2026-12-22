import styles from './LoadingSpinner.module.css';

function LoadingSpinner() {
  return (
    <output className={styles.loading} aria-live="polite">
      <span className={styles.spinner} aria-hidden="true" />
      <span>Loading characters...</span>
    </output>
  );
}

export { LoadingSpinner };
