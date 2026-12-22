import type { Character } from '@/shared/api/characters';
import { CharacterCard } from '@/components/CharacterCard';
import { Pagination } from '@/components/Pagination';
import styles from './CharactersPage.module.css';

interface CharacterCatalogProps {
  characters: Character[];
  search: string;
  currentPage: number;
  totalPages: number;
}

function CharacterCatalog({ characters, search, currentPage, totalPages }: CharacterCatalogProps) {
  if (characters.length === 0) {
    return (
      <p className={styles.empty}>
        {search ? `No characters found for "${search}".` : 'No characters available.'}
      </p>
    );
  }

  return (
    <>
      <div className={styles.grid}>
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>

      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </>
  );
}

export { CharacterCatalog };
