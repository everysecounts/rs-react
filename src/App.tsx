import { useEffect, useReducer, useState } from 'react';

import { Dashboard } from './components/Dashboard';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import { createSavedLocation } from './services/createSavedLocation';
import { savedLocationsReducer } from './reducers/savedLocations';
import { isSavedLocations } from './services/isSavedLocations';

import type { SearchData } from './types/weather';

function App() {
  const { read, write } = useLocalStorage('saved-locations', isSavedLocations);

  const [lastSearch, setLastSearch] = useState<SearchData | null>(null);

  const [savedLocations, dispatch] = useReducer(
    savedLocationsReducer,
    read,
    (readSavedLocations) => readSavedLocations() ?? [],
  );

  const weatherState = useWeatherSearch(lastSearch);

  useEffect(() => {
    write(savedLocations);
  }, [savedLocations, write]);

  function handleSearch(data: SearchData) {
    setLastSearch(data);
  }

  function handleSaveLocation() {
    if (weatherState.status !== 'success') {
      return;
    }

    dispatch({
      type: 'ADD_LOCATION',
      payload: createSavedLocation(weatherState.data),
    });
  }

  return (
    <Dashboard
      weatherState={weatherState}
      savedLocations={savedLocations}
      dispatch={dispatch}
      onSearch={handleSearch}
      onSaveLocation={handleSaveLocation}
    />
  );
}

export { App };
