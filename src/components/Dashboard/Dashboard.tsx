import { CurrentWeather } from '../CurrentWeather';
import { SavedLocations } from '../SavedLocations';
import { SearchBar } from '../SearchBar';

import styles from './Dashboard.module.css';

import type { SearchData, WeatherState } from '../../types/weather';

interface DashboardProps {
  weatherState: WeatherState;
  onSearch: (data: SearchData) => void;
}

function Dashboard({ weatherState, onSearch }: DashboardProps) {
  return (
    <main className={styles.dashboard}>
      <header className={styles.header}>
        <h1 className={styles.title}>Weather Dashboard</h1>
      </header>

      <SearchBar onSearch={onSearch} />

      <div className={styles.results}>
        <h2 className={styles.resultsTitle}>Results</h2>

        <CurrentWeather state={weatherState} />

        <SavedLocations />
      </div>
    </main>
  );
}

export { Dashboard };
