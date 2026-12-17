import { redirect, type LoaderFunctionArgs } from 'react-router';
import { getCharacters } from '@/shared/api/characters';

async function charactersLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const rawPage = url.searchParams.get('page');
  const parsedPage = Number(rawPage);
  const page = rawPage !== null && Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  if (rawPage !== String(page)) {
    url.searchParams.set('page', String(page));
    throw redirect(`${url.pathname}?${url.searchParams.toString()}`);
  }

  const data = await getCharacters(page, request.signal);

  if (page > data.info.pages && data.info.pages > 0) {
    throw new Response('Page not found', { status: 404 });
  }

  return { ...data, currentPage: page };
}

export { charactersLoader };
