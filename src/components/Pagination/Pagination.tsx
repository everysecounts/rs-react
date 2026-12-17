import { Link, useLocation } from 'react-router';
import styles from './Pagination.module.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

interface PageItemProps {
  page: number;
  currentPage: number;
  search: string;
}

function pageLink(page: number, search: string): string {
  const params = new URLSearchParams(search);
  params.set('page', String(page));

  return `/?${params.toString()}`;
}

function PageItem({ page, currentPage, search }: PageItemProps) {
  if (page === currentPage) {
    return (
      <span className={`${styles.page} ${styles.active}`} aria-current="page">
        {page}
      </span>
    );
  }

  return (
    <Link className={styles.page} to={pageLink(page, search)}>
      {page}
    </Link>
  );
}

function PaginationControl({
  page,
  direction,
  disabled,
  search,
}: {
  page: number;
  direction: 'previous' | 'next';
  disabled: boolean;
  search: string;
}) {
  const symbol = direction === 'previous' ? '‹' : '›';
  const label = direction === 'previous' ? 'Previous page' : 'Next page';
  const className = `${styles.control}${disabled ? ` ${styles.disabled}` : ''}`;

  if (disabled) {
    return (
      <span className={className} aria-disabled="true">
        {symbol}
      </span>
    );
  }

  return (
    <Link className={className} to={pageLink(page, search)} aria-label={label}>
      {symbol}
    </Link>
  );
}

function getVisiblePages(currentPage: number, totalPages: number): number[] {
  const start = Math.max(1, Math.min(currentPage - 2, totalPages - 4));

  return Array.from({ length: Math.min(5, totalPages) }, (_, index) => start + index);
}

function Pagination({ currentPage, totalPages }: PaginationProps) {
  const location = useLocation();

  if (totalPages <= 1) return null;

  const pages = getVisiblePages(currentPage, totalPages);
  const firstPage = pages.at(0)!;
  const lastPage = pages.at(-1)!;

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <PaginationControl
        page={currentPage - 1}
        direction="previous"
        disabled={currentPage === 1}
        search={location.search}
      />

      {firstPage > 1 && (
        <>
          <PageItem page={1} currentPage={currentPage} search={location.search} />
          {firstPage > 2 && <span className={styles.ellipsis}>…</span>}
        </>
      )}

      {pages.map((page) => (
        <PageItem key={page} page={page} currentPage={currentPage} search={location.search} />
      ))}

      {lastPage < totalPages && (
        <>
          {lastPage < totalPages - 1 && <span className={styles.ellipsis}>…</span>}
          <PageItem page={totalPages} currentPage={currentPage} search={location.search} />
        </>
      )}

      <PaginationControl
        page={currentPage + 1}
        direction="next"
        disabled={currentPage === totalPages}
        search={location.search}
      />
    </nav>
  );
}

export { Pagination };
