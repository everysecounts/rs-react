import { useEffect } from 'react';

import { getErrorMessage } from '../../services/getErrorMessage';
import { fetchCurrentWeather } from '../../services/weather';

import type { SavedLocation, WeatherObservation } from '../../types/weather';
import type { Dispatch } from 'react';
import type { SavedLocationsAction } from '../../reducers/savedLocations';

function useSavedLocationRefresh(
  location: SavedLocation,
  dispatch: Dispatch<SavedLocationsAction>,
) {
  useEffect(() => {
    if (location.status !== 'loading') {
      return;
    }

    const controller = new AbortController();

    async function refetchWeather() {
      try {
        const weather: WeatherObservation = await fetchCurrentWeather(
          location.latitude,
          location.longitude,
          location.units,
          controller.signal,
        );

        if (!controller.signal.aborted) {
          dispatch({
            type: 'REFETCH_SUCCESS',
            payload: { id: location.id, weather },
          });
        }
      } catch (error: unknown) {
        if (!controller.signal.aborted) {
          dispatch({
            type: 'REFETCH_ERROR',
            payload: { id: location.id, error: getErrorMessage(error) },
          });
        }
      }
    }

    void refetchWeather();

    return () => controller.abort();
  }, [
    location.id,
    location.latitude,
    location.longitude,
    location.status,
    location.units,
    dispatch,
  ]);
}

export { useSavedLocationRefresh };
