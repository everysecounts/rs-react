import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { ThemeProvider } from '@/app/ThemeProvider';
import { routes } from '@/app/router';

describe('App routing', () => {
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

    expect(screen.getByRole('heading', { name: 'About mini-shop' })).toBeInTheDocument();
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

  it('renders the not found page for unknown routes', () => {
    const router = createMemoryRouter(routes, { initialEntries: ['/unknown'] });
    render(
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>,
    );

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
