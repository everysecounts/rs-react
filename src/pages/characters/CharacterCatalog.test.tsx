import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { CharacterCatalog } from './CharacterCatalog';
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

describe('CharacterCatalog', () => {
  it('renders the empty state when no search results exist', () => {
    render(
      <MemoryRouter>
        <CharacterCatalog characters={[]} search="" currentPage={1} totalPages={0} />
      </MemoryRouter>,
    );

    expect(screen.getByText('No characters available.')).toBeInTheDocument();
  });

  it('shows the search-specific empty state', () => {
    render(
      <MemoryRouter>
        <CharacterCatalog characters={[]} search="Nobody" currentPage={1} totalPages={0} />
      </MemoryRouter>,
    );

    expect(screen.getByText('No characters found for "Nobody".')).toBeInTheDocument();
  });

  it('renders character cards and pagination for a populated result', () => {
    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <CharacterCatalog characters={[character]} search="" currentPage={1} totalPages={3} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'View Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
  });
});
