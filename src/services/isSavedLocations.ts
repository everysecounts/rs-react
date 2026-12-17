import type { SavedLocation, Status, Units, WeatherObservation } from '../types/weather';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isUnits(value: unknown): value is Units {
  return value === 'metric' || value === 'imperial';
}

function isStatus(value: unknown): value is Status {
  return value === 'idle' || value === 'loading' || value === 'success' || value === 'error';
}

function isWeatherObservation(value: unknown): value is WeatherObservation {
  return (
    isRecord(value) &&
    typeof value.tempC === 'number' &&
    Number.isFinite(value.tempC) &&
    typeof value.code === 'number' &&
    Number.isFinite(value.code) &&
    typeof value.fetchedAt === 'number' &&
    Number.isFinite(value.fetchedAt)
  );
}

function isSavedLocation(value: unknown): value is SavedLocation {
  if (
    !isRecord(value) ||
    typeof value.id !== 'string' ||
    typeof value.name !== 'string' ||
    typeof value.latitude !== 'number' ||
    !Number.isFinite(value.latitude) ||
    typeof value.longitude !== 'number' ||
    !Number.isFinite(value.longitude) ||
    !isUnits(value.units) ||
    !isStatus(value.status)
  ) {
    return false;
  }

  if ('weather' in value && !isWeatherObservation(value.weather)) {
    return false;
  }

  if ('error' in value && typeof value.error !== 'string') {
    return false;
  }

  return true;
}

function isSavedLocations(value: unknown): value is SavedLocation[] {
  return Array.isArray(value) && value.every((item) => isSavedLocation(item));
}

export { isSavedLocations };
