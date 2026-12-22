import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';

import { App } from './App';

describe('App', () => {
  it('renders the application navigation', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Characters' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
  });

  it.each([
    ['/', 'Rick and Morty | Catalog'],
    ['/character/12?page=2', 'Character Details'],
    ['/about', 'Rick and Morty | About'],
  ])('sets the document title for %s', (path, expectedTitle) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>,
    );

    expect(document.title).toBe(expectedTitle);
  });
});
