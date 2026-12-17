import styles from './AboutPage.module.css';

function AboutPage() {
  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>About this project</p>
      <h1>Rick and Morty Catalog</h1>
    </section>
  );
}

export { AboutPage };
