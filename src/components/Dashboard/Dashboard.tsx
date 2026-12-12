import { useState } from 'react';

import { CurrentWeather } from '../CurrentWeather';
import { ErrorBoundary } from '../ErrorBoundary';
import { ErrorTestComponent } from '../ErrorBoundary/ErrorTestComponent';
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

function isCurrentWeatherSaved(
  weatherState: WeatherState,
  savedLocations: SavedLocation[],
): boolean {
  if (weatherState.status !== 'success') {
    return false;
  }

  return savedLocations.some(
    (location) =>
      location.latitude === weatherState.data.latitude &&
      location.longitude === weatherState.data.longitude &&
      location.units === weatherState.data.units,
  );
}

function Dashboard({
  weatherState,
  savedLocations,
  dispatch,
  onSearch,
  onSaveLocation,
}: DashboardProps) {
  const [shouldThrow, setShouldThrow] = useState(false);

  return (
    <main className={styles.dashboard}>
      <header className={styles.header}>
        <h1 className={styles.title}>Weather Dashboard</h1>
      </header>

      <SearchBar onSearch={onSearch} />

      <button
        className={styles.errorTriggerButton}
        type="button"
        onClick={() => setShouldThrow(true)}
      >
        Test Error Boundary
      </button>

      <ErrorBoundary onReset={() => setShouldThrow(false)}>
        <div className={styles.results}>
          <ErrorTestComponent shouldThrow={shouldThrow} />

          <h2 className={styles.resultsTitle}>Results</h2>

          <CurrentWeather
            state={weatherState}
            onSave={onSaveLocation}
            isSaved={isCurrentWeatherSaved(weatherState, savedLocations)}
          />

          <SavedLocations locations={savedLocations} dispatch={dispatch} />
        </div>
      </ErrorBoundary>
    </main>
  );
}

export { Dashboard };
