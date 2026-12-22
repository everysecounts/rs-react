import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider, useLocation } from 'react-router';
import { CharacterDetailsPage } from './CharacterDetailsPage';
import type { Character } from '@/shared/api/characters';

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

function LocationOutput() {
  const location = useLocation();
  return <output>{`${location.pathname}${location.search}`}</output>;
}

describe('CharacterDetailsPage', () => {
  function renderDetails(initialEntry: string) {
    const router = createMemoryRouter(
      [
        {
          path: '/character/:id',
          loader: () => character,
          element: (
            <>
              <CharacterDetailsPage />
              <LocationOutput />
            </>
          ),
        },
      ],
      { initialEntries: [initialEntry] },
    );
    return render(<RouterProvider router={router} />);
  }

  it('renders character information and a close link preserving the catalog query', async () => {
    renderDetails('/character/1?page=3&search=rick');

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByText('Character #1')).toBeInTheDocument();
    expect(screen.getByText('Human')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Rick Sanchez' })).toHaveAttribute('src', '/rick.png');
    expect(screen.getByRole('link', { name: 'Close character details' })).toHaveAttribute(
      'href',
      '/?page=3&search=rick',
    );
  });

  it('falls back to the first catalog page when no query string exists', async () => {
    renderDetails('/character/1');

    expect(await screen.findByRole('link', { name: 'Close character details' })).toHaveAttribute(
      'href',
      '/?page=1',
    );
  });
});
