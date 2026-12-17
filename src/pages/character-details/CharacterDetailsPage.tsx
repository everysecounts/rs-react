import { Link, useLoaderData, useLocation } from 'react-router';
import type { characterLoader } from './characterLoader';
import styles from './CharacterDetailsPage.module.css';

function CharacterDetailsPage() {
  const character = useLoaderData<typeof characterLoader>();
  const location = useLocation();
  const previousLocation = (location.state as { from?: unknown } | null)?.from;
  const returnTo =
    typeof previousLocation === 'string' &&
    previousLocation.startsWith('/') &&
    !previousLocation.startsWith('//')
      ? previousLocation
      : '/';

  return (
    <article className={styles.detail}>
      <Link className={styles.back} to={returnTo}>
        ← Back to characters
      </Link>
      <div className={styles.panel}>
        <img className={styles.image} src={character.image} alt={character.name} />
        <div className={styles.content}>
          <p className={styles.eyebrow}>Character #{character.id}</p>
          <h1>{character.name}</h1>
          <dl className={styles.facts}>
            <div>
              <dt>Status</dt>
              <dd>{character.status}</dd>
            </div>
            <div>
              <dt>Species</dt>
              <dd>{character.species}</dd>
            </div>
            <div>
              <dt>Gender</dt>
              <dd>{character.gender}</dd>
            </div>
            <div>
              <dt>Origin</dt>
              <dd>{character.origin.name}</dd>
            </div>
            <div>
              <dt>Last known location</dt>
              <dd>{character.location.name}</dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}

export { CharacterDetailsPage };
