import type { SavedLocation, WeatherObservation } from '../types/weather';

export type SavedLocationsAction =
  | { type: 'ADD_LOCATION'; payload: SavedLocation }
  | { type: 'REMOVE_LOCATION'; payload: { id: string } }
  | { type: 'REFETCH_START'; payload: { id: string } }
  | { type: 'REFETCH_SUCCESS'; payload: { id: string; weather: WeatherObservation } }
  | { type: 'REFETCH_ERROR'; payload: { id: string; error: string } };

function savedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD_LOCATION': {
      const isDuplicate = state.some(
        (location) =>
          location.latitude === action.payload.latitude &&
          location.longitude === action.payload.longitude &&
          location.units === action.payload.units,
      );

      if (isDuplicate) {
        return state;
      }

      return [...state, action.payload];
    }

    case 'REMOVE_LOCATION':
      return state.filter((location) => location.id !== action.payload.id);

    case 'REFETCH_START':
      return state.map((location) =>
        location.id === action.payload.id
          ? { ...location, status: 'loading', error: undefined }
          : location,
      );

    case 'REFETCH_SUCCESS':
      return state.map((location) =>
        location.id === action.payload.id
          ? {
              ...location,
              weather: action.payload.weather,
              status: 'success',
              error: undefined,
            }
          : location,
      );

    case 'REFETCH_ERROR':
      return state.map((location) =>
        location.id === action.payload.id
          ? { ...location, status: 'error', error: action.payload.error }
          : location,
      );
  }
}

export { savedLocationsReducer };
