import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { vi } from 'vitest';
import { CharactersPage } from './CharactersPage';
import { CharacterDetailsPage } from '@/pages/character-details/CharacterDetailsPage';
import type { Character } from '@/shared/api/characters';

vi.mock('@/hooks/useMobileScrollLock', () => ({ useMobileScrollLock: vi.fn() }));

const character: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Earth', url: '' },
  image: '/rick.png',
  episode: [],
  url: '',
  created: '',
};

const catalogData = {
  info: { count: 1, pages: 2, next: null, prev: null },
  results: [character],
  currentPage: 1,
  search: '',
};

function renderCharacters(initialEntry = '/?page=1') {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        Component: CharactersPage,
        loader: () => catalogData,
        children: [
          {
            path: 'character/:id',
            loader: () => character,
            Component: CharacterDetailsPage,
          },
        ],
      },
    ],
    { initialEntries: [initialEntry] },
  );
  return render(<RouterProvider router={router} />);
}

describe('CharactersPage', () => {
  it('renders the catalog without a selected character on first load', async () => {
    renderCharacters();

    expect(await screen.findByRole('heading', { name: 'Characters' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View Rick Sanchez' })).toBeInTheDocument();
    expect(
      screen.queryByRole('complementary', { name: 'Character details' }),
    ).not.toBeInTheDocument();
  });

  it('opens the nested detail outlet and closes it back to the same catalog URL', async () => {
    const user = userEvent.setup();
    renderCharacters('/?page=1&search=rick');

    await user.click(await screen.findByRole('link', { name: 'View Rick Sanchez' }));
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Rick Sanchez' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('complementary', { name: 'Character details' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Close character details' }));
    expect(await screen.findByRole('heading', { name: 'Characters' })).toBeInTheDocument();
    expect(
      screen.queryByRole('complementary', { name: 'Character details' }),
    ).not.toBeInTheDocument();
  });
});
