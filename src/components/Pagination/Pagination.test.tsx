import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { Pagination } from './Pagination';

function renderPagination(path: string, currentPage: number, totalPages: number) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route
          path="*"
          element={<Pagination currentPage={currentPage} totalPages={totalPages} />}
        />
      </Routes>
    </MemoryRouter>,
  );
}

describe('Pagination', () => {
  it('does not render when there is only one page', () => {
    const { container } = renderPagination('/?page=1', 1, 1);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders page links and marks the current page', () => {
    renderPagination('/?page=2&search=rick', 2, 4);

    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
    expect(screen.getByText('2')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Next page' })).toHaveAttribute(
      'href',
      '/?page=3&search=rick',
    );
  });

  it('disables previous on the first page and next on the last page', () => {
    const firstPage = renderPagination('/?page=1', 1, 8);
    expect(screen.getByText('‹')).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByRole('link', { name: 'Next page' })).toHaveAttribute('href', '/?page=2');
    firstPage.unmount();

    renderPagination('/?page=8', 8, 8);
    expect(screen.getByText('›')).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByRole('link', { name: 'Previous page' })).toHaveAttribute('href', '/?page=7');
  });

  it('shows ellipses and first/last page links for a long list', () => {
    renderPagination('/?page=10', 10, 20);

    expect(screen.getByRole('link', { name: '1' })).toHaveAttribute('href', '/?page=1');
    expect(screen.getByRole('link', { name: '20' })).toHaveAttribute('href', '/?page=20');
    expect(screen.getAllByText('…')).toHaveLength(2);
  });

  it('preserves the current path and unrelated query parameters', () => {
    renderPagination('/catalog?page=3&search=Morty&sort=name', 3, 5);

    expect(screen.getByRole('link', { name: 'Next page' })).toHaveAttribute(
      'href',
      '/catalog?page=4&search=Morty&sort=name',
    );
  });
});
