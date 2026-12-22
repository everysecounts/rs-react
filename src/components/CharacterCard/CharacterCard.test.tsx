import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { CharacterCard } from './CharacterCard';
import styles from './CharacterCard.module.css';
import type { Character } from '@/shared/api/characters';

function makeCharacter(status: string): Character {
  return {
    id: 8,
    name: 'Summer Smith',
    status,
    species: 'Human',
    type: '',
    gender: 'Female',
    origin: { name: 'Earth', url: '' },
    location: { name: 'Earth', url: '' },
    image: '/summer.png',
    episode: [],
    url: '',
    created: '',
  };
}

describe('CharacterCard', () => {
  it('shows character details and preserves catalog query parameters', () => {
    render(
      <MemoryRouter initialEntries={['/?page=3&search=summer']}>
        <CharacterCard character={makeCharacter('Alive')} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Summer Smith' })).toBeInTheDocument();
    expect(screen.getByText('Human')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Summer Smith' })).toHaveAttribute('src', '/summer.png');
    expect(screen.getByRole('link', { name: 'View Summer Smith' })).toHaveAttribute(
      'href',
      '/character/8?page=3&search=summer',
    );
  });

  it.each([
    ['Alive', 'alive'],
    ['Dead', 'dead'],
    ['Unknown', 'unknown'],
  ])('applies the %s status style', (status, className) => {
    const { container } = render(
      <MemoryRouter>
        <CharacterCard character={makeCharacter(status)} />
      </MemoryRouter>,
    );

    expect(
      container.querySelector(`.${styles[className as keyof typeof styles]}`),
    ).toBeInTheDocument();
  });
});
