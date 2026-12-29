import { Link } from 'react-router';
import styles from './AboutPage.module.scss';

function AboutPage() {
  return (
    <section className={styles.page} aria-labelledby="about-title">
      <p className={styles.eyebrow}>ABOUT THIS PROJECT</p>
      <h1 id="about-title">Mini-shop</h1>
      <p className={styles.description}>
        Mini-shop is a demo online store built with React and TypeScript. The project demonstrates
        client-side routing, global state management with Zustand, theme management with React
        Context, and cart persistence using localStorage.
      </p>
      <p className={styles.description}>
        The product catalog is provided locally, while the shopping cart supports adding products,
        changing quantities, removing items, and calculating the total price.
      </p>
      <div className={styles.links}>
        <a href="https://github.com/everysecounts" target="_blank" rel="noopener noreferrer">
          GitHub profile
        </a>
        <a href="https://rs.school/courses/reactjs" target="_blank" rel="noopener noreferrer">
          RS School React course
        </a>
      </div>
      <Link className={styles.backLink} to="/">
        Back to shop
      </Link>
    </section>
  );
}

export { AboutPage };
