import { SavedLocationItem } from './SavedLocationItem';

import type { SavedLocation } from '../../types/weather';
import type { Dispatch } from 'react';
import type { SavedLocationsAction } from '../../reducers/savedLocations';

import styles from './SavedLocations.module.css';

interface SavedLocationsProps {
  locations: SavedLocation[];
  dispatch: Dispatch<SavedLocationsAction>;
}

function SavedLocations({ locations, dispatch }: SavedLocationsProps) {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>Saved Locations</h2>

      {locations.length === 0 ? (
        <p className={styles.empty}>Your saved locations will appear here.</p>
      ) : (
        <ul className={styles.list}>
          {locations.map((location) => (
            <SavedLocationItem key={location.id} location={location} dispatch={dispatch} />
          ))}
        </ul>
      )}
    </section>
  );
}

export { SavedLocations };
