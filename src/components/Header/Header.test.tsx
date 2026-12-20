import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { Header } from './Header';

function CurrentLocation() {
  const location = useLocation();
  return <output aria-label="Current location">{`${location.pathname}${location.search}`}</output>;
}

describe('Header navigation to About', () => {
  it('navigates to About and stores the current catalog URL for the return link', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/?page=4&search=rick']}>
        <Header />
        <Routes>
          <Route path="/" element={<p>Catalog page</p>} />
          <Route path="/about" element={<p>About page</p>} />
        </Routes>
        <CurrentLocation />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(screen.getByText('About page')).toBeInTheDocument();
    expect(screen.getByLabelText('Current location')).toHaveTextContent('/about');
  });
});

describe('Header catalog navigation', () => {
  it('keeps the Characters navigation link on the current catalog route', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/?page=2']}>
        <Header />
        <CurrentLocation />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('link', { name: 'Characters' }));
    expect(screen.getByLabelText('Current location')).toHaveTextContent('/?page=2');
  });
});

describe('Header return navigation', () => {
  it('uses the saved catalog location when returning from About', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter
        initialEntries={[
          { pathname: '/about', state: { charactersReturnTo: '/?page=5&search=morty' } },
        ]}
      >
        <Header />
        <Routes>
          <Route path="/" element={<p>Catalog page</p>} />
          <Route path="/about" element={<p>About page</p>} />
        </Routes>
        <CurrentLocation />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('link', { name: 'Characters' }));
    expect(screen.getByText('Catalog page')).toBeInTheDocument();
    expect(screen.getByLabelText('Current location')).toHaveTextContent('/?page=5&search=morty');
  });
});
