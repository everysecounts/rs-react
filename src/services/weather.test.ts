import { afterEach, expect, it, vi } from 'vitest';

import { fetchCurrentWeather } from './weather';

afterEach(() => {
  vi.restoreAllMocks();
});

it('returns weather in Celsius', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(
      JSON.stringify({
        current: { temperature_2m: 20, weather_code: 1 },
      }),
      { status: 200 },
    ),
  );

  const result = await fetchCurrentWeather(
    51.5072,
    -0.1276,
    'metric',
    new AbortController().signal,
  );

  expect(result.tempC).toBe(20);
  expect(result.code).toBe(1);
  expect(result.fetchedAt).toEqual(expect.any(Number));
});

it('converts Fahrenheit to Celsius internally', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(
      JSON.stringify({
        current: { temperature_2m: 68, weather_code: 2 },
      }),
      { status: 200 },
    ),
  );

  const result = await fetchCurrentWeather(
    51.5072,
    -0.1276,
    'imperial',
    new AbortController().signal,
  );

  expect(result.tempC).toBe(20);
  expect(result.code).toBe(2);
});

it('throws an error for an HTTP failure', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}', { status: 500 }));

  await expect(fetchCurrentWeather(51, 0, 'metric', new AbortController().signal)).rejects.toThrow(
    'Unable to fetch weather. Please try again.',
  );
});

it('rejects an invalid response structure', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(JSON.stringify({ invalid: true }), { status: 200 }),
  );

  await expect(fetchCurrentWeather(51, 0, 'metric', new AbortController().signal)).rejects.toThrow(
    'Invalid response from weather service.',
  );
});

it('rejects incomplete weather data', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(
      JSON.stringify({
        current: { temperature_2m: '20', weather_code: 1 },
      }),
      { status: 200 },
    ),
  );

  await expect(fetchCurrentWeather(51, 0, 'metric', new AbortController().signal)).rejects.toThrow(
    'Weather data is incomplete or invalid.',
  );
});

it('passes the abort signal to fetch', async () => {
  const controller = new AbortController();
  const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(
      JSON.stringify({
        current: { temperature_2m: 20, weather_code: 1 },
      }),
      { status: 200 },
    ),
  );

  await fetchCurrentWeather(51, 0, 'metric', controller.signal);

  expect(fetchMock.mock.calls[0][1]?.signal).toBe(controller.signal);
});
