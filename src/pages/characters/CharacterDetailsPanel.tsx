import type { ReactNode } from 'react';
import { LoadingSpinner } from '@/components/LoadingSpinner';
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

export { CharacterDetailsPanel };
