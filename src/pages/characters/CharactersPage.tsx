import { useLoaderData, useNavigation } from 'react-router';
import type { charactersLoader } from './charactersLoader';
import { CharacterCard } from '@/components/CharacterCard/CharacterCard';
import { LoadingSpinner } from '@/components/LoadingSpinner/LoadingSpinner';
import { Pagination } from '@/components/Pagination/Pagination';
import styles from './CharactersPage.module.css';

function CharactersPage() {
  const data = useLoaderData<typeof charactersLoader>();
  const navigation = useNavigation();

  if (navigation.state === 'loading') {
    return <LoadingSpinner />;
  }

  return (
    <section className={styles.page} aria-labelledby="characters-title">
      <header className={styles.heading}>
        <h1 id="characters-title">Characters</h1>
        <p className={styles.description}>{data.info.count.toLocaleString()} characters</p>
      </header>

      <div className={styles.grid}>
        {data.results.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>

      <Pagination currentPage={data.currentPage} totalPages={data.info.pages} />
    </section>
  );
}

export { CharactersPage };
