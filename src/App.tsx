/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { useState } from 'react';

import { SearchBar } from './components/SearchBar';
import { CurrentWeather } from './components/CurrentWeather';
import { SavedLocations } from './components/SavedLocations';

type Units = 'metric' | 'imperial';

interface SearchData {
  city: string;
  units: Units;
}

function App() {
  const [lastSearch, setLastSearch] = useState<SearchData | null>(null);

  function handleSearch(data: SearchData) {
    setLastSearch(data);
  }

  return (
    <main>
      <header>
        <h1>Weather Dashboard</h1>
      </header>

      <SearchBar onSearch={handleSearch} />

      <div className="results">
        <h2>Results</h2>

        {lastSearch && (
          <p aria-live="polite">
            Search submitted: {lastSearch.city}, {lastSearch.units}
          </p>
        )}

        <CurrentWeather />
        <SavedLocations />
      </div>
    </main>
  );
}

export { App };
