import { afterEach, expect, it, vi } from 'vitest';

import { geocodeCity } from './geocoding';

afterEach(() => {
  vi.restoreAllMocks();
});

it('returns a geocoded city', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(
      JSON.stringify({
        results: [{ name: 'London', latitude: 51.5072, longitude: -0.1276 }],
      }),
      { status: 200 },
    ),
  );

  const result = await geocodeCity('London', new AbortController().signal);

  expect(result).toEqual({
    name: 'London',
    latitude: 51.5072,
    longitude: -0.1276,
  });
});

it('throws an error when the city is not found', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(JSON.stringify({ results: [] }), { status: 200 }),
  );

  await expect(geocodeCity('Unknown', new AbortController().signal)).rejects.toThrow(
    'City "Unknown" not found. Check the spelling and try again.',
  );
});

it('throws an error for an HTTP failure', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}', { status: 500 }));

  await expect(geocodeCity('London', new AbortController().signal)).rejects.toThrow(
    'Unable to search for this city. Please try again.',
  );
});

it('rejects an invalid response structure', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(JSON.stringify({ results: 'invalid' }), { status: 200 }),
  );

  await expect(geocodeCity('London', new AbortController().signal)).rejects.toThrow(
    'Invalid response from geocoding service.',
  );
});

it('rejects invalid city coordinates', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(
      JSON.stringify({
        results: [{ name: 'London', latitude: '51.5', longitude: -0.1276 }],
      }),
      { status: 200 },
    ),
  );

  await expect(geocodeCity('London', new AbortController().signal)).rejects.toThrow(
    'Invalid city data received.',
  );
});

it('passes the abort signal to fetch', async () => {
  const controller = new AbortController();
  const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(
      JSON.stringify({
        results: [{ name: 'London', latitude: 51.5072, longitude: -0.1276 }],
      }),
      { status: 200 },
    ),
  );

  await geocodeCity('London', controller.signal);

  expect(fetchMock.mock.calls[0][1]?.signal).toBe(controller.signal);
});

it('throws a not-found error when results are missing', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(JSON.stringify({ generationtime_ms: 0.1 }), { status: 200 }),
  );

  await expect(geocodeCity('Unknown', new AbortController().signal)).rejects.toThrow(
    'City "Unknown" not found. Check the spelling and try again.',
  );
});
