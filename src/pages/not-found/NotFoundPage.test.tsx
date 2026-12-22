import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { NotFoundPage } from './NotFoundPage';

describe('NotFoundPage', () => {
  it('shows the 404 status, an explanatory message, and a link back to the catalog', () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>,
    );

    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Page Not Found' })).toBeInTheDocument();
    expect(
      screen.getByText("The page you are looking for doesn't exist or may have been moved."),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to Characters' })).toHaveAttribute(
      'href',
      '/?page=1',
    );
  });
});
