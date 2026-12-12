import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

import { useWeatherSearch } from './useWeatherSearch';

import type { SearchData } from '../types/weather';

function mockWeatherFetch() {
  const fetchMock = vi.spyOn(globalThis, 'fetch');

  fetchMock
    .mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          results: [{ name: 'London', latitude: 51.5072, longitude: -0.1276 }],
        }),
        { status: 200 },
      ),
    )
    .mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          current: { temperature_2m: 20, weather_code: 1 },
        }),
        { status: 200 },
      ),
    );

  return fetchMock;
}

/** Fetch that stays pending until AbortSignal fires, then rejects — no open handles. */
function mockAbortableFetch() {
  const signals: AbortSignal[] = [];

  vi.spyOn(globalThis, 'fetch').mockImplementation((_input, init) => {
    const signal = init?.signal;
    if (signal) {
      signals.push(signal);
    }

    return new Promise<Response>((_resolve, reject) => {
      if (signal?.aborted) {
        reject(new DOMException('The operation was aborted.', 'AbortError'));
        return;
      }

      signal?.addEventListener(
        'abort',
        () => {
          reject(new DOMException('The operation was aborted.', 'AbortError'));
        },
        { once: true },
      );
    });
  });

  return signals;
}

afterEach(() => {
  vi.restoreAllMocks();
});

it('returns idle when no search is provided', () => {
  const { result, unmount } = renderHook(() => useWeatherSearch(null));

  expect(result.current).toEqual({ status: 'idle' });
  unmount();
});

it('returns loading and then success', async () => {
  mockWeatherFetch();

  const search: SearchData = { city: 'London', units: 'metric' };
  const { result, unmount } = renderHook(() => useWeatherSearch(search));

  expect(result.current).toEqual({ status: 'loading', city: 'London' });

  await waitFor(() => {
    expect(result.current.status).toBe('success');
  });

  if (result.current.status !== 'success') {
    throw new Error('Expected successful weather result.');
  }

  expect(result.current.data).toMatchObject({
    city: 'London',
    latitude: 51.5072,
    longitude: -0.1276,
    units: 'metric',
    tempC: 20,
    code: 1,
  });

  unmount();
});

it('returns an error when the city is not found', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(JSON.stringify({ results: [] }), { status: 200 }),
  );

  const search: SearchData = { city: 'Unknown', units: 'metric' };
  const { result, unmount } = renderHook(() => useWeatherSearch(search));

  await waitFor(() => {
    expect(result.current.status).toBe('error');
  });

  expect(result.current).toMatchObject({
    status: 'error',
    message: 'City "Unknown" was not found.',
  });

  unmount();
});

it('returns a network error message', async () => {
  vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));

  const search: SearchData = { city: 'London', units: 'metric' };
  const { result, unmount } = renderHook(() => useWeatherSearch(search));

  await waitFor(() => {
    expect(result.current.status).toBe('error');
  });

  expect(result.current).toMatchObject({
    status: 'error',
    message: 'Unable to connect to the weather service. Check your internet connection.',
  });

  unmount();
});

it('aborts the request when the hook unmounts', async () => {
  const signals = mockAbortableFetch();

  const { unmount } = renderHook(() => useWeatherSearch({ city: 'London', units: 'metric' }));

  await waitFor(() => {
    expect(signals).toHaveLength(1);
  });

  unmount();

  expect(signals[0].aborted).toBe(true);
});

it('aborts the previous request when a new search starts', async () => {
  const signals = mockAbortableFetch();

  const firstSearch: SearchData = { city: 'London', units: 'metric' };
  const secondSearch: SearchData = { city: 'Paris', units: 'metric' };
  const { rerender, unmount } = renderHook(
    ({ search }: { search: SearchData }) => useWeatherSearch(search),
    { initialProps: { search: firstSearch } },
  );

  await waitFor(() => {
    expect(signals).toHaveLength(1);
  });

  rerender({ search: secondSearch });

  await waitFor(() => {
    expect(signals).toHaveLength(2);
  });

  expect(signals[0].aborted).toBe(true);
  expect(signals[1].aborted).toBe(false);

  unmount();

  expect(signals[1].aborted).toBe(true);
});
