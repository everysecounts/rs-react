import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { RouteError } from './RouteError';

describe('RouteError', () => {
  it('shows a not-found message for a 404 route response', async () => {
    const router = createMemoryRouter(
      [
        {
          path: '/',
          loader: () => {
            throw new Response('Not found', { status: 404 });
          },
          element: <p>Catalog</p>,
          errorElement: <RouteError />,
        },
      ],
      { initialEntries: ['/'] },
    );
    render(<RouterProvider router={router} />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The requested page or character was not found.',
    );
  });

  it('shows an ordinary error message and retries the route loader', async () => {
    const user = userEvent.setup();
    let attempts = 0;
    const router = createMemoryRouter(
      [
        {
          path: '/',
          loader: () => {
            attempts += 1;
            if (attempts === 1) throw new Error('Network unavailable');
            return null;
          },
          element: <p>Catalog loaded</p>,
          errorElement: <RouteError />,
        },
      ],
      { initialEntries: ['/'] },
    );
    render(<RouterProvider router={router} />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Network unavailable');
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('Catalog loaded')).toBeInTheDocument();
    expect(attempts).toBe(2);
  });
});
