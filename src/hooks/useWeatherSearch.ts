import { useEffect, useState } from 'react';

import { geocodeCity } from '../services/geocoding';
import { NetworkError } from '../services/fetchWithNetworkError';
import { fetchCurrentWeather } from '../services/weather';

import type { SearchData, WeatherData, WeatherState } from '../types/weather';

interface SearchResult {
  search: SearchData;
  state: WeatherState;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof NetworkError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Something went wrong. Please try again.';
}

async function loadWeather(search: SearchData, signal: AbortSignal): Promise<WeatherData> {
  const city = await geocodeCity(search.city, signal);

  const observation = await fetchCurrentWeather(
    city.latitude,
    city.longitude,
    search.units,
    signal,
  );

  return {
    city: city.name,
    latitude: city.latitude,
    longitude: city.longitude,
    units: search.units,
    ...observation,
  };
}

async function runSearch(
  search: SearchData,
  signal: AbortSignal,
  onSuccess: (data: WeatherData) => void,
  onError: (message: string) => void,
): Promise<void> {
  try {
    const data = await loadWeather(search, signal);

    if (!signal.aborted) {
      onSuccess(data);
    }
  } catch (error: unknown) {
    if (!signal.aborted) {
      onError(getErrorMessage(error));
    }
  }
}

function useWeatherSearch(search: SearchData | null): WeatherState {
  const [result, setResult] = useState<SearchResult | null>(null);

  useEffect(() => {
    if (!search) {
      return;
    }

    const controller = new AbortController();

    void runSearch(
      search,
      controller.signal,
      (data) => {
        setResult({
          search,
          state: { status: 'success', data },
        });
      },
      (message) => {
        setResult({
          search,
          state: { status: 'error', message },
        });
      },
    );

    return () => controller.abort();
  }, [search]);

  if (!search) {
    return { status: 'idle' };
  }

  if (result?.search !== search) {
    return { status: 'loading', city: search.city };
  }

  return result.state;
}

export { useWeatherSearch };
