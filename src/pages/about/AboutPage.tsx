import { Link, useLocation } from 'react-router';
import styles from './AboutPage.module.css';

interface NavigationState {
  charactersReturnTo?: string;
}

function AboutPage() {
  const location = useLocation();
  const state = location.state as NavigationState | null;
  const returnTo = state?.charactersReturnTo ?? '/?page=1';

  return (
    <section className={styles.page} aria-labelledby="about-title">
      <p className={styles.eyebrow}>About this project</p>
      <h1 id="about-title">Rick and Morty Catalog</h1>
      <p>
        A character catalog built with React, TypeScript, and React Router as part of the RS School
        React course.
      </p>
      <p>
        <strong>Author:</strong>{' '}
        <a href="https://github.com/everysecounts" target="_blank" rel="noopener noreferrer">
          everysecounts
        </a>
      </p>
      <a href="https://rs.school/courses/reactjs" target="_blank" rel="noopener noreferrer">
        RS School React course
      </a>
      <Link className={styles.backButton} to={returnTo}>
        Back to Characters
      </Link>
    </section>
  );
}

export { AboutPage };
