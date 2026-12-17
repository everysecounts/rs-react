import { Link, useLocation } from 'react-router';
import type { Character } from '@/shared/api/characters';
import styles from './CharacterCard.module.css';

interface CharacterCardProps {
  character: Character;
}

function CharacterCard({ character }: CharacterCardProps) {
  const location = useLocation();
  const returnTo = `${location.pathname}${location.search}${location.hash}`;
  const statusClass =
    character.status.toLowerCase() === 'alive'
      ? styles.alive
      : character.status.toLowerCase() === 'dead'
        ? styles.dead
        : styles.unknown;

  return (
    <article className={styles.card}>
      <Link
        className={styles.link}
        to={`/character/${character.id}`}
        state={{ from: returnTo }}
        aria-label={`View ${character.name}`}
      >
        <div className={styles.imageWrap}>
          <img
            className={styles.image}
            src={character.image}
            alt={character.name}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className={styles.content}>
          <h2 className={styles.name}>{character.name}</h2>
          <p className={styles.meta}>
            <span className={`${styles.status} ${statusClass}`} />
            <span>{character.status}</span>
            <span aria-hidden="true">·</span>
            <span>{character.species}</span>
          </p>
          <div className={styles.location}>
            <span className={styles.label}>Last known location</span>
            <span className={styles.value}>{character.location.name}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export { CharacterCard };
