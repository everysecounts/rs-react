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
  pathname: string;
}

interface PaginationControlProps {
  page: number;
  direction: 'previous' | 'next';
  disabled: boolean;
  search: string;
  pathname: string;
}

interface PageLinksProps {
  pages: number[];
  currentPage: number;
  totalPages: number;
  search: string;
  pathname: string;
}

function pageLink(page: number, search: string, pathname: string): string {
  const params = new URLSearchParams(search);
  params.set('page', String(page));

  return `${pathname}?${params.toString()}`;
}

function PageItem({ page, currentPage, search, pathname }: PageItemProps) {
  if (page === currentPage) {
    return (
      <span className={`${styles.page} ${styles.active}`} aria-current="page">
        {page}
      </span>
    );
  }

  return (
    <Link className={styles.page} to={pageLink(page, search, pathname)}>
      {page}
    </Link>
  );
}

function PaginationControl({
  page,
  direction,
  disabled,
  search,
  pathname,
}: PaginationControlProps) {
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
    <Link className={className} to={pageLink(page, search, pathname)} aria-label={label}>
      {symbol}
    </Link>
  );
}

function getVisiblePages(currentPage: number, totalPages: number): number[] {
  const start = Math.max(1, Math.min(currentPage - 2, totalPages - 4));

  return Array.from({ length: Math.min(5, totalPages) }, (_, index) => start + index);
}

function PageLinks({ pages, currentPage, totalPages, search, pathname }: PageLinksProps) {
  const firstPage = pages.at(0)!;
  const lastPage = pages.at(-1)!;

  return (
    <>
      {firstPage > 1 && (
        <>
          <PageItem page={1} currentPage={currentPage} search={search} pathname={pathname} />
          {firstPage > 2 && <span className={styles.ellipsis}>…</span>}
        </>
      )}

      {pages.map((page) => (
        <PageItem
          key={page}
          page={page}
          currentPage={currentPage}
          search={search}
          pathname={pathname}
        />
      ))}

      {lastPage < totalPages && (
        <>
          {lastPage < totalPages - 1 && <span className={styles.ellipsis}>…</span>}
          <PageItem
            page={totalPages}
            currentPage={currentPage}
            search={search}
            pathname={pathname}
          />
        </>
      )}
    </>
  );
}

function Pagination({ currentPage, totalPages }: PaginationProps) {
  const location = useLocation();

  if (totalPages <= 1) return null;

  const pages = getVisiblePages(currentPage, totalPages);
  const { search, pathname } = location;

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <PaginationControl
        page={currentPage - 1}
        direction="previous"
        disabled={currentPage === 1}
        search={search}
        pathname={pathname}
      />

      <PageLinks
        pages={pages}
        currentPage={currentPage}
        totalPages={totalPages}
        search={search}
        pathname={pathname}
      />

      <PaginationControl
        page={currentPage + 1}
        direction="next"
        disabled={currentPage === totalPages}
        search={search}
        pathname={pathname}
      />
    </nav>
  );
}

export { Pagination };
