import styles from './ThemeToggle.module.scss';

function ThemeToggle() {
  return (
    <button className={styles.button} type="button" disabled aria-label="Theme switcher">
      Theme
    </button>
  );
}

export { ThemeToggle };
