import type { LoaderFunctionArgs } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCharacters } from '@/shared/api/characters';
import { charactersLoader } from './charactersLoader';

vi.mock('@/shared/api/characters', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/shared/api/characters')>();
  return { ...actual, getCharacters: vi.fn() };
});

const data = {
  info: { count: 1, pages: 3, next: null, prev: null },
  results: [],
};

function args(urlPath: string): LoaderFunctionArgs {
  const request = new Request(`http://localhost${urlPath}`);
  return {
    request,
    params: {},
    context: {} as LoaderFunctionArgs['context'],
    url: new URL(request.url),
    pattern: '/',
  };
}

describe('charactersLoader redirects', () => {
  beforeEach(() => {
    vi.mocked(getCharacters).mockReset();
  });

  it('redirects to the canonical first-page URL when page is absent', async () => {
    await expect(charactersLoader(args('/'))).rejects.toHaveProperty('status', 302);
    expect(getCharacters).not.toHaveBeenCalled();
  });

  it.each(['/?page=0', '/?page=-2', '/?page=1.5', '/?page=abc', '/?search=%20rick%20'])(
    'redirects non-normalized URL %s',
    async (url) => {
      await expect(charactersLoader(args(url))).rejects.toMatchObject({
        status: 302,
        headers: expect.any(Headers),
      });
      expect(getCharacters).not.toHaveBeenCalled();
    },
  );
});

describe('charactersLoader data loading', () => {
  beforeEach(() => {
    vi.mocked(getCharacters).mockReset();
  });

  it('loads the requested page and search query', async () => {
    vi.mocked(getCharacters).mockResolvedValue(data);

    await charactersLoader(args('/?page=2&search=rick'));

    expect(getCharacters).toHaveBeenCalledWith(2, 'rick', expect.any(AbortSignal));
  });

  it('throws a 404 when the requested page exceeds the available pages', async () => {
    vi.mocked(getCharacters).mockResolvedValue(data);

    await expect(charactersLoader(args('/?page=4'))).rejects.toMatchObject({ status: 404 });
  });
});

describe('charactersLoader API errors', () => {
  beforeEach(() => {
    vi.mocked(getCharacters).mockReset();
  });

  it('returns an empty result for an unknown search on the first page', async () => {
    const notFound = Object.assign(new Error('Not found'), {
      name: 'ApiError',
      status: 404 as number,
    });
    vi.mocked(getCharacters).mockImplementation(() => Promise.reject(notFound));

    const result = await charactersLoader(args('/?page=1&search=not-a-character'));

    expect(result).toEqual({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
      currentPage: 1,
      search: 'not-a-character',
    });
  });

  it('rethrows API errors that are not an empty search result', async () => {
    const error = Object.assign(new Error('Rate limited'), {
      name: 'ApiError',
      status: 429 as number,
    });
    vi.mocked(getCharacters).mockImplementation(() => Promise.reject(error));

    await expect(charactersLoader(args('/?page=1'))).rejects.toBe(error);
  });
});
