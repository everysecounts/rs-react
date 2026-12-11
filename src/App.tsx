import { useReducer, useState } from 'react';

import { Dashboard } from './components/Dashboard';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import { savedLocationsReducer } from './reducers/savedLocations';

import type { SavedLocation, SearchData } from './types/weather';

function App() {
  const [lastSearch, setLastSearch] = useState<SearchData | null>(null);
  const [savedLocations, dispatch] = useReducer(savedLocationsReducer, []);
  const weatherState = useWeatherSearch(lastSearch);

  function handleSearch(data: SearchData) {
    setLastSearch(data);
  }

  function handleSaveLocation() {
    if (weatherState.status !== 'success') {
      return;
    }

    const { data } = weatherState;

    const location: SavedLocation = {
      id: crypto.randomUUID(),
      name: data.city,
      latitude: data.latitude,
      longitude: data.longitude,
      units: data.units,
      weather: {
        tempC: data.tempC,
        code: data.code,
        fetchedAt: data.fetchedAt,
      },
      status: 'success',
    };

    dispatch({ type: 'ADD_LOCATION', payload: location });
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
