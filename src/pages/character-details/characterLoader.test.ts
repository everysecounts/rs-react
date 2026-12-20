import type { LoaderFunctionArgs } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCharacter } from '@/shared/api/characters';
import { characterLoader } from './characterLoader';

vi.mock('@/shared/api/characters', () => ({ getCharacter: vi.fn() }));

function args(id: string): LoaderFunctionArgs {
  const request = new Request(`http://localhost/character/${id}`);
  return {
    params: { id },
    request,
    context: {} as LoaderFunctionArgs['context'],
    url: new URL(request.url),
    pattern: '/character/:id',
  };
}

describe('characterLoader', () => {
  beforeEach(() => vi.mocked(getCharacter).mockReset());

  it('loads a character using the route parameter', async () => {
    const character = { id: 12, name: 'Test character' };
    vi.mocked(getCharacter).mockResolvedValue(character as never);

    await expect(characterLoader(args('12'))).resolves.toEqual(character);
    expect(getCharacter).toHaveBeenCalledWith(12, expect.any(AbortSignal));
  });

  it.each(['abc', '0', '-1', '1.5'])('returns 404 for invalid id %s', async (id) => {
    let thrown: unknown;

    try {
      await characterLoader(args(id));
    } catch (error) {
      thrown = error;
    }

    expect(thrown).toBeInstanceOf(Response);
    expect((thrown as Response).status).toBe(404);
    expect(getCharacter).not.toHaveBeenCalled();
  });
});
