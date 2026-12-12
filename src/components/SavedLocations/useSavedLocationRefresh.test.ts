import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useSavedLocationRefresh } from './useSavedLocationRefresh';

import type { SavedLocation } from '../../types/weather';
import type { SavedLocationsAction } from '../../reducers/savedLocations';

const location: SavedLocation = {
  id: 'location-1',
  name: 'London',
  latitude: 51.5072,
  longitude: -0.1276,
  units: 'metric',
  status: 'loading',
};

function mockAbortableFetch() {
  let requestSignal: AbortSignal | undefined;

  vi.spyOn(globalThis, 'fetch').mockImplementation((_input, init) => {
    requestSignal = init?.signal ?? undefined;

    return new Promise<Response>((_resolve, reject) => {
      if (requestSignal?.aborted) {
        reject(new DOMException('The operation was aborted.', 'AbortError'));
        return;
      }

      requestSignal?.addEventListener(
        'abort',
        () => {
          reject(new DOMException('The operation was aborted.', 'AbortError'));
        },
        { once: true },
      );
    });
  });

  return () => requestSignal;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useSavedLocationRefresh — request conditions', () => {
  it('does not fetch when the location is not loading', () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch');
    const dispatch = vi.fn<(action: SavedLocationsAction) => void>();

    const { unmount } = renderHook(() =>
      useSavedLocationRefresh({ ...location, status: 'success' }, dispatch),
    );

    expect(fetchMock).not.toHaveBeenCalled();
    unmount();
  });
});

describe('useSavedLocationRefresh — request results', () => {
  it('dispatches REFETCH_SUCCESS after a successful request', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          current: { temperature_2m: 20, weather_code: 1 },
        }),
        { status: 200 },
      ),
    );
    const dispatch = vi.fn<(action: SavedLocationsAction) => void>();

    const { unmount } = renderHook(() => useSavedLocationRefresh(location, dispatch));

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith({
        type: 'REFETCH_SUCCESS',
        payload: {
          id: 'location-1',
          weather: expect.objectContaining({ tempC: 20, code: 1 }),
        },
      });
    });

    unmount();
  });

  it('dispatches REFETCH_ERROR when the request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    const dispatch = vi.fn<(action: SavedLocationsAction) => void>();

    const { unmount } = renderHook(() => useSavedLocationRefresh(location, dispatch));

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith({
        type: 'REFETCH_ERROR',
        payload: {
          id: 'location-1',
          error: 'Unable to connect to the weather service. Check your internet connection.',
        },
      });
    });

    unmount();
  });
});

describe('useSavedLocationRefresh — cleanup', () => {
  it('aborts the request and ignores its result when the hook unmounts', async () => {
    const getSignal = mockAbortableFetch();
    const dispatch = vi.fn<(action: SavedLocationsAction) => void>();

    const { unmount } = renderHook(() => useSavedLocationRefresh(location, dispatch));

    await waitFor(() => {
      expect(getSignal()).toBeDefined();
    });

    unmount();

    expect(getSignal()?.aborted).toBe(true);
    expect(dispatch).not.toHaveBeenCalled();
  });
});
