import { useState } from 'react';

import { Dashboard } from './components/Dashboard';
import { useWeatherSearch } from './hooks/useWeatherSearch';

import type { SearchData } from './types/weather';

function App() {
  const [lastSearch, setLastSearch] = useState<SearchData | null>(null);
  const weatherState = useWeatherSearch(lastSearch);

  function handleSearch(data: SearchData) {
    setLastSearch(data);
  }

  return <Dashboard weatherState={weatherState} onSearch={handleSearch} />;
}

export { App };
