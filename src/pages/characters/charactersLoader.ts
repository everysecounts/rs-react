import { redirect, type LoaderFunctionArgs } from 'react-router';
import { getCharacters } from '@/shared/api/characters';

function isNotFoundApiError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    (error as { status: unknown }).status === 404
  );
}

async function charactersLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const rawPage = url.searchParams.get('page');
  const parsedPage = Number(rawPage);
  const page = rawPage !== null && Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const rawSearch = url.searchParams.get('search') ?? '';
  const search = rawSearch.trim();

  if (rawPage !== String(page) || rawSearch !== search) {
    url.searchParams.set('page', String(page));

    if (search) {
      url.searchParams.set('search', search);
    } else {
      url.searchParams.delete('search');
    }

    throw redirect(`${url.pathname}?${url.searchParams.toString()}`);
  }

  try {
    const data = await getCharacters(page, search, request.signal);

    if (page > data.info.pages && data.info.pages > 0) {
      throw new Response('Page not found', { status: 404 });
    }

    return { ...data, currentPage: page, search };
  } catch (error) {
    if (isNotFoundApiError(error) && search && page === 1) {
      return {
        info: { count: 0, pages: 0, next: null, prev: null },
        results: [],
        currentPage: 1,
        search,
      };
    }

    throw error;
  }
}

export { charactersLoader };
