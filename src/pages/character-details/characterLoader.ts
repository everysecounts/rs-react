import type { LoaderFunctionArgs } from 'react-router';
import { getCharacter } from '@/shared/api/characters';

function characterLoader({ params, request }: LoaderFunctionArgs) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) {
    throw new Response('Character not found', { status: 404 });
  }
  return getCharacter(id, request.signal);
}

export { characterLoader };
