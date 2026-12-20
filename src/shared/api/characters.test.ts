import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError, getCharacter, getCharacters } from './characters';

function characterResponse(id = 1) {
  return {
    id,
    name: `Character ${id}`,
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: { name: 'Earth', url: '' },
    location: { name: 'Earth', url: '' },
    image: '',
    episode: [],
    url: '',
    created: '',
  };
}

function listResponse() {
  return {
    info: { count: 1, pages: 1, next: null, prev: null },
    results: [characterResponse()],
  };
}

function mockResponse(data: unknown, status = 200) {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: status >= 200 && status < 300,
      status,
      json: vi.fn().mockResolvedValue(data),
    }),
  );
}

beforeEach(() => {
  sessionStorage.clear();
  vi.unstubAllGlobals();
});

describe('characters API list and detail requests', () => {
  it('requests a page and trims the search query', async () => {
    mockResponse(listResponse());

    const result = await getCharacters(2, '  Rick  ');

    expect(result.results[0].name).toBe('Character 1');
    expect(fetch).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character/?page=2&name=Rick',
      { signal: undefined },
    );
  });

  it('normalizes invalid page values and omits an empty search', async () => {
    mockResponse(listResponse());

    await getCharacters(0.5, '   ');

    expect(fetch).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character/?page=1', {
      signal: undefined,
    });
  });

  it('requests a character by id and normalizes the id', async () => {
    mockResponse(characterResponse(7));

    const result = await getCharacter(7.9);

    expect(result.id).toBe(7);
    expect(fetch).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character/7', {
      signal: undefined,
    });
  });
});

describe('characters API in-memory cache', () => {
  it('uses the cache for repeated requests', async () => {
    mockResponse(listResponse());

    await getCharacters(91, 'cache-check');
    await getCharacters(91, 'cache-check');

    expect(fetch).toHaveBeenCalledTimes(1);
  });
});

describe('characters API session storage cache', () => {
  it('does not fetch again when a response is available in session storage', async () => {
    const data = listResponse();
    sessionStorage.setItem(
      'rick-and-morty:api-cache:characters-page-92-search-session-check',
      JSON.stringify({ data, expiresAt: Date.now() + 60_000 }),
    );
    mockResponse({});

    const result = await getCharacters(92, 'session-check');

    expect(result).toEqual(data);
    expect(fetch).not.toHaveBeenCalled();
  });

  it('removes expired session cache entries and fetches fresh data', async () => {
    const key = 'rick-and-morty:api-cache:characters-page-93-search-expired-check';
    sessionStorage.setItem(
      key,
      JSON.stringify({ data: listResponse(), expiresAt: Date.now() - 1 }),
    );
    mockResponse(listResponse());

    await getCharacters(93, 'expired-check');

    expect(sessionStorage.getItem(key)).not.toBeNull();
    expect(fetch).toHaveBeenCalledOnce();
  });

  it('ignores malformed session cache data and fetches from the API', async () => {
    sessionStorage.setItem(
      'rick-and-morty:api-cache:characters-page-94-search-malformed-check',
      '{invalid json',
    );
    mockResponse(listResponse());

    await getCharacters(94, 'malformed-check');

    expect(fetch).toHaveBeenCalledOnce();
  });
});

describe('characters API HTTP errors', () => {
  it('throws an ApiError for a missing resource', async () => {
    mockResponse({}, 404);

    await expect(getCharacter(404)).rejects.toMatchObject({
      name: 'ApiError',
      status: 404,
    });
  });

  it('throws an ApiError when the API rate-limits requests', async () => {
    mockResponse({}, 429);

    await expect(getCharacter(429)).rejects.toMatchObject({
      name: 'ApiError',
      status: 429,
    });
  });

  it('throws an ApiError for other unsuccessful responses', async () => {
    mockResponse({}, 500);

    await expect(getCharacter(500)).rejects.toBeInstanceOf(ApiError);
    await expect(getCharacter(500)).rejects.toMatchObject({ status: 500 });
  });
});

describe('characters API network and abort handling', () => {
  it('wraps network errors with a readable message', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    await expect(getCharacter(503)).rejects.toThrow('Unable to connect to the Rick and Morty API.');
  });

  it('preserves abort errors', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const controller = new AbortController();
    controller.abort();

    await expect(getCharacter(504, controller.signal)).rejects.toMatchObject({
      name: 'AbortError',
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('preserves an AbortError thrown by fetch', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new DOMException('Aborted', 'AbortError')));

    await expect(getCharacter(505)).rejects.toMatchObject({ name: 'AbortError' });
  });
});
