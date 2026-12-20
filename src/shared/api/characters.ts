interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: { name: string; url: string };
  location: { name: string; url: string };
  image: string;
  episode: string[];
  url: string;
  created: string;
}

interface CharactersResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}

class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const API_URL = 'https://rickandmortyapi.com/api';
const CACHE_TTL = 10 * 60 * 1_000;
const CACHE_STORAGE_KEY = 'rick-and-morty:api-cache:';
const memoryCache = new Map<string, { data: unknown; expiresAt: number }>();

function readCache<T>(key: string): T | null {
  const memoryEntry = memoryCache.get(key);

  if (memoryEntry) {
    if (memoryEntry.expiresAt > Date.now()) {
      return memoryEntry.data as T;
    }
    memoryCache.delete(key);
  }

  try {
    const raw = sessionStorage.getItem(`${CACHE_STORAGE_KEY}${key}`);
    if (!raw) return null;

    const entry = JSON.parse(raw) as { data: T; expiresAt: number };
    if (typeof entry.expiresAt !== 'number' || entry.expiresAt <= Date.now()) {
      sessionStorage.removeItem(`${CACHE_STORAGE_KEY}${key}`);
      return null;
    }

    memoryCache.set(key, entry);
    return entry.data;
  } catch {
    return null;
  }
}

function writeCache<T>(key: string, data: T): void {
  const entry = { data, expiresAt: Date.now() + CACHE_TTL };
  memoryCache.set(key, entry);

  try {
    sessionStorage.setItem(`${CACHE_STORAGE_KEY}${key}`, JSON.stringify(entry));
  } catch {
    memoryCache.set(key, entry);
  }
}

async function request<T>(url: string, cacheKey: string, signal?: AbortSignal): Promise<T> {
  if (signal?.aborted) {
    throw new DOMException('The request was aborted.', 'AbortError');
  }

  const cached = readCache<T>(cacheKey);
  if (cached !== null) return cached;

  let response: Response;

  try {
    response = await fetch(url, { signal });
  } catch (error) {
    const isAbortError =
      typeof error === 'object' && error !== null && 'name' in error && error.name === 'AbortError';

    if (signal?.aborted || isAbortError) {
      throw error;
    }
    throw new Error('Unable to connect to the Rick and Morty API.', { cause: error });
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new ApiError('The requested resource was not found.', 404);
    }
    if (response.status === 429) {
      throw new ApiError(
        'The API is temporarily rate-limiting requests. Please wait and try again.',
        429,
      );
    }
    throw new ApiError(`API request failed (${response.status}).`, response.status);
  }

  const data = (await response.json()) as T;
  writeCache(cacheKey, data);
  return data;
}

function getCharacters(
  page: number,
  search: string,
  signal?: AbortSignal,
): Promise<CharactersResponse> {
  const safePage = Math.max(1, Math.floor(page));
  const normalizedSearch = search.trim();
  const params = new URLSearchParams({ page: String(safePage) });

  if (normalizedSearch) {
    params.set('name', normalizedSearch);
  }

  const url = `${API_URL}/character/?${params.toString()}`;
  const cacheKey = `characters-page-${safePage}-search-${normalizedSearch.toLowerCase()}`;

  return request<CharactersResponse>(url, cacheKey, signal);
}

function getCharacter(id: number, signal?: AbortSignal): Promise<Character> {
  const safeId = Math.max(1, Math.floor(id));
  const url = `${API_URL}/character/${safeId}`;
  return request<Character>(url, `character-${safeId}`, signal);
}

export { ApiError, getCharacter, getCharacters, type Character, type CharactersResponse };
