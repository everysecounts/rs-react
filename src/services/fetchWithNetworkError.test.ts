import { afterEach, describe, expect, it, vi } from 'vitest';

import { fetchWithNetworkError, NetworkError } from './fetchWithNetworkError';

describe('fetchWithNetworkError', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns a successful fetch response', async () => {
    const response = new Response('{}', { status: 200 });
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(response);

    await expect(fetchWithNetworkError('/test')).resolves.toBe(response);
    expect(fetchMock).toHaveBeenCalledWith('/test', undefined);
  });

  it('converts a TypeError into NetworkError', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(fetchWithNetworkError('/test')).rejects.toBeInstanceOf(NetworkError);
  });

  it('preserves non-network errors', async () => {
    const error = new Error('Unexpected error');
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(error);

    await expect(fetchWithNetworkError('/test')).rejects.toBe(error);
  });

  it('passes request options to fetch', async () => {
    const response = new Response('{}', { status: 200 });
    const controller = new AbortController();
    const options: RequestInit = { signal: controller.signal };

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(response);

    await fetchWithNetworkError('/test', options);

    expect(fetchMock).toHaveBeenCalledWith('/test', options);
  });
});
