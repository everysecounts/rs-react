import { CurrentWeather } from '../CurrentWeather';
import { SavedLocations } from '../SavedLocations';
import { SearchBar } from '../SearchBar';

import styles from './Dashboard.module.css';

import type { Dispatch } from 'react';
import type { SavedLocation, SearchData, WeatherState } from '../../types/weather';
import type { SavedLocationsAction } from '../../reducers/savedLocations';

interface DashboardProps {
  weatherState: WeatherState;
  savedLocations: SavedLocation[];
  dispatch: Dispatch<SavedLocationsAction>;
  onSearch: (data: SearchData) => void;
  onSaveLocation: () => void;
}

function Dashboard({
  weatherState,
  savedLocations,
  dispatch,
  onSearch,
  onSaveLocation,
}: DashboardProps) {
  return (
    <main className={styles.dashboard}>
      <header className={styles.header}>
        <h1 className={styles.title}>Weather Dashboard</h1>
      </header>

      <SearchBar onSearch={onSearch} />

      <div className={styles.results}>
        <h2 className={styles.resultsTitle}>Results</h2>

        <CurrentWeather
          state={weatherState}
          onSave={onSaveLocation}
          isSaved={
            weatherState.status === 'success' &&
            savedLocations.some(
              (location) =>
                location.latitude === weatherState.data.latitude &&
                location.longitude === weatherState.data.longitude &&
                location.units === weatherState.data.units,
            )
          }
        />

        <SavedLocations locations={savedLocations} dispatch={dispatch} />
      </div>
    </main>
  );
}

export { Dashboard };
