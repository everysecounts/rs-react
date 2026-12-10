import { fetchWithNetworkError } from './fetchWithNetworkError';
import type { Units, WeatherObservation } from '../types/weather';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parseWeatherResponse(data: unknown): { temperature: number; code: number } {
  if (!isRecord(data) || !isRecord(data.current)) {
    throw new Error('Invalid response from weather service.');
  }

  const temperature = data.current.temperature_2m;
  const code = data.current.weather_code;

  if (
    typeof temperature !== 'number' ||
    !Number.isFinite(temperature) ||
    typeof code !== 'number' ||
    !Number.isFinite(code)
  ) {
    throw new TypeError('Weather data is incomplete or invalid.');
  }

  return { temperature, code };
}

async function fetchCurrentWeather(
  latitude: number,
  longitude: number,
  units: Units,
  signal: AbortSignal,
): Promise<WeatherObservation> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code',
    temperature_unit: units === 'metric' ? 'celsius' : 'fahrenheit',
    timezone: 'auto',
  });

  const response = await fetchWithNetworkError(`https://api.open-meteo.com/v1/forecast?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Unable to fetch weather. Please try again.');
  }

  const data: unknown = await response.json();
  const current = parseWeatherResponse(data);

  const tempC = units === 'metric' ? current.temperature : ((current.temperature - 32) * 5) / 9;

  return {
    tempC,
    code: current.code,
    fetchedAt: Date.now(),
  };
}

export { fetchCurrentWeather };
