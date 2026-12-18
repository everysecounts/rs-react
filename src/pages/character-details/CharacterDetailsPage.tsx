import { Link, useLoaderData, useLocation } from 'react-router';
import type { Character } from '@/shared/api/characters';
import type { characterLoader } from './characterLoader';
import styles from './CharacterDetailsPage.module.css';

function CharacterFacts({ character }: { character: Character }) {
  return (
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
  );
}

function CharacterDetailsPage() {
  const character = useLoaderData<typeof characterLoader>();
  const location = useLocation();
  const previousLocation = (location.state as { from?: unknown } | null)?.from;

  const returnTo =
    typeof previousLocation === 'string' &&
    previousLocation.startsWith('/') &&
    !previousLocation.startsWith('//')
      ? previousLocation
      : `/${location.search || '?page=1'}`;

  return (
    <article className={styles.detail}>
      <Link
        className={styles.close}
        to={returnTo}
        aria-label="Close character details"
        title="Close character details"
      >
        ×
      </Link>

      <div className={styles.panel}>
        <img className={styles.image} src={character.image} alt={character.name} />

        <div className={styles.content}>
          <p className={styles.eyebrow}>Character #{character.id}</p>
          <h1>{character.name}</h1>
          <CharacterFacts character={character} />
        </div>
      </div>
    </article>
  );
}

export { CharacterDetailsPage };
