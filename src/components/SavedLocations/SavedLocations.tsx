import styles from './SavedLocations.module.css';

function SavedLocations() {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>Saved Locations</h2>

      <p className={styles.empty}>Your saved locations will appear here.</p>
    </section>
  );
}

export { SavedLocations };
