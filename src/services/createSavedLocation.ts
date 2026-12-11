import type { SavedLocation, WeatherData } from '../types/weather';

function createSavedLocation(data: WeatherData): SavedLocation {
  return {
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
}

export { createSavedLocation };
