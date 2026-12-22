import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider, useLocation } from 'react-router';
import { CharacterSearch } from './CharacterSearch';

function LocationOutput() {
  const location = useLocation();
  return <output aria-label="Current URL">{`${location.pathname}${location.search}`}</output>;
}

function SearchHarness() {
  const location = useLocation();
  const search = new URLSearchParams(location.search).get('search') ?? '';
  return (
    <>
      <CharacterSearch search={search} />
      <LocationOutput />
    </>
  );
}

function renderSearch(path: string) {
  const router = createMemoryRouter([{ path: '*', element: <SearchHarness /> }], {
    initialEntries: [path],
  });
  return render(<RouterProvider router={router} />);
}

describe('CharacterSearch', () => {
  it('renders a labeled search input with the current query', () => {
    renderSearch('/?page=1&search=rick');

    expect(screen.getByRole('searchbox', { name: 'Search characters' })).toHaveValue('rick');
  });

  it('submits the query and resets pagination to page one', async () => {
    const user = userEvent.setup();
    renderSearch('/?page=4');

    await user.type(screen.getByRole('searchbox'), 'Morty');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(screen.getByLabelText('Current URL')).toHaveTextContent('/?search=Morty&page=1');
  });

  it('submits an empty query when the search field is cleared', async () => {
    const user = userEvent.setup();
    renderSearch('/?page=1&search=Rick');

    const input = screen.getByRole('searchbox');
    await user.clear(input);

    expect(screen.getByLabelText('Current URL')).toHaveTextContent('/?search=&page=1');
  });
});
