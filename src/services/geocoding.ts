import { fetchWithNetworkError } from './fetchWithNetworkError';
import type { GeocodedCity } from '../types/weather';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parseGeocodingResponse(data: unknown): GeocodedCity | null {
  if (!isRecord(data)) {
    throw new Error('Invalid response from geocoding service.');
  }

  if (data.results === undefined) {
    return null;
  }

  if (!Array.isArray(data.results)) {
    throw new TypeError('Invalid response from geocoding service.');
  }

  const result: unknown = data.results[0];

  if (result === undefined) {
    return null;
  }

  if (!isRecord(result)) {
    throw new Error('Invalid city data received.');
  }

  const { name, latitude, longitude } = result;

  if (
    typeof name !== 'string' ||
    typeof latitude !== 'number' ||
    !Number.isFinite(latitude) ||
    typeof longitude !== 'number' ||
    !Number.isFinite(longitude)
  ) {
    throw new TypeError('Invalid city data received.');
  }

  return { name, latitude, longitude };
}

async function geocodeCity(city: string, signal: AbortSignal): Promise<GeocodedCity> {
  const params = new URLSearchParams({
    name: city,
    count: '1',
    language: 'en',
    format: 'json',
  });

  const response = await fetchWithNetworkError(
    `https://geocoding-api.open-meteo.com/v1/search?${params}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error('Unable to search for this city. Please try again.');
  }

  const data: unknown = await response.json();
  const result = parseGeocodingResponse(data);

  if (!result) {
    throw new Error(`City "${city}" not found. Check the spelling and try again.`);
  }

  return result;
}

export { geocodeCity };
