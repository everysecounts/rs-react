import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { AboutPage } from './AboutPage';

describe('AboutPage', () => {
  it('shows the GitHub author link, RS School course link, and return link', () => {
    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: '/about',
            state: {
              charactersReturnTo: '/character/1?page=3&search=rick',
            },
          },
        ]}
      >
        <AboutPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'everysecounts' })).toHaveAttribute(
      'href',
      'https://github.com/everysecounts',
    );
    expect(screen.getByRole('link', { name: 'RS School React course' })).toHaveAttribute(
      'href',
      'https://rs.school/courses/reactjs',
    );
    expect(screen.getByRole('link', { name: 'Back to Characters' })).toHaveAttribute(
      'href',
      '/character/1?page=3&search=rick',
    );
  });

  it('returns to the first catalog page when navigation state is missing', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <AboutPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Back to Characters' })).toHaveAttribute(
      'href',
      '/?page=1',
    );
  });
});
