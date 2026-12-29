import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { ThemeProvider } from '@/app/ThemeProvider';
import { App } from './App';
import { routes } from '@/app/router';

it('renders the application with the shop page', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Products' })).toBeInTheDocument();
});

it('renders the shop page at the root route', () => {
  const router = createMemoryRouter(routes, { initialEntries: ['/'] });
  render(
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>,
  );

  expect(screen.getByRole('heading', { name: 'Products' })).toBeInTheDocument();
});

it('renders the about page', () => {
  const router = createMemoryRouter(routes, { initialEntries: ['/about'] });
  render(
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>,
  );

  expect(screen.getByRole('heading', { name: 'Mini-shop' })).toBeInTheDocument();
});

it('renders the cart page', () => {
  const router = createMemoryRouter(routes, { initialEntries: ['/cart'] });
  render(
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>,
  );

  expect(screen.getByRole('heading', { name: 'Shopping cart' })).toBeInTheDocument();
});

it('renders the complete not found page without the header', () => {
  const router = createMemoryRouter(routes, { initialEntries: ['/unknown'] });
  render(
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>,
  );

  expect(screen.getByText('404')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  expect(screen.getByText('The page you are looking for does not exist.')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Back to shop' })).toBeInTheDocument();
  expect(screen.queryByRole('banner')).not.toBeInTheDocument();
});
