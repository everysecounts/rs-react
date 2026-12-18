import { useLoaderData, useLocation, useNavigate, useNavigation, useOutlet } from 'react-router';
import type { ReactNode } from 'react';
import type { charactersLoader } from './charactersLoader';
import { CharacterCard } from '@/components/CharacterCard/CharacterCard';
import { LoadingSpinner } from '@/components/LoadingSpinner/LoadingSpinner';
import { Pagination } from '@/components/Pagination/Pagination';
import { useMobileScrollLock } from '@/hooks/useMobileScrollLock';
import styles from './CharactersPage.module.css';

interface CharacterDetailsPanelProps {
  isLoading: boolean;
  outlet: ReactNode;
  onClose: () => void;
}

function CharacterDetailsPanel({ isLoading, outlet, onClose }: CharacterDetailsPanelProps) {
  return (
    <aside className={styles.details} aria-label="Character details">
      <button
        type="button"
        className={styles.backdrop}
        aria-label="Close character details"
        onClick={onClose}
      />

      <div className={styles.detailsContent}>{isLoading ? <LoadingSpinner /> : outlet}</div>
    </aside>
  );
}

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

      <div className={`${styles.resultsLayout}${hasDetails ? ` ${styles.withDetails}` : ''}`}>
        <div className={styles.catalog}>
          <div className={styles.grid}>
            {data.results.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>

          <Pagination currentPage={data.currentPage} totalPages={data.info.pages} />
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
