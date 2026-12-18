import { useLoaderData, useLocation, useNavigate, useNavigation, useOutlet } from 'react-router';
import type { charactersLoader } from './charactersLoader';
import { CharacterSearch } from '@/components/CharacterSearch';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { useMobileScrollLock } from '@/hooks/useMobileScrollLock';
import { CharacterCatalog } from './CharacterCatalog';
import { CharacterDetailsPanel } from './CharacterDetailsPanel';
import styles from './CharactersPage.module.css';

function CharactersPage() {
  const data = useLoaderData<typeof charactersLoader>();
  const navigation = useNavigation();
  const outlet = useOutlet();
  const location = useLocation();
  const navigate = useNavigate();

  const isDetailNavigation =
    navigation.state === 'loading' && navigation.location?.pathname.startsWith('/character/');

  const hasDetails = isDetailNavigation || outlet !== null;
  const returnTo = `/${location.search || '?page=1'}${location.hash}`;

  useMobileScrollLock(hasDetails);

  if (navigation.state === 'loading' && !isDetailNavigation) {
    return <LoadingSpinner />;
  }

  return (
    <section className={styles.page} aria-labelledby="characters-title">
      <header className={styles.heading}>
        <h1 id="characters-title">Characters</h1>
        <p className={styles.description}>{data.info.count.toLocaleString()} characters</p>
      </header>

      <CharacterSearch search={data.search} />

      <div className={`${styles.resultsLayout}${hasDetails ? ` ${styles.withDetails}` : ''}`}>
        <div className={styles.catalog}>
          <CharacterCatalog
            characters={data.results}
            search={data.search}
            currentPage={data.currentPage}
            totalPages={data.info.pages}
          />
        </div>

        {hasDetails && (
          <CharacterDetailsPanel
            isLoading={isDetailNavigation}
            outlet={outlet}
            onClose={() => navigate(returnTo)}
          />
        )}
      </div>
    </section>
  );
}

export { CharactersPage };
