import { expect, test, type Page } from '@playwright/test';

const API_URL = 'https://rickandmortyapi.com/api/character';

function character(id: number, name: string) {
  return {
    id,
    name,
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: { name: 'Earth', url: '' },
    location: { name: 'Earth', url: '' },
    image: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=',
    episode: [],
    url: `${API_URL}/${id}`,
    created: '2017-11-04T18:48:46.250Z',
  };
}

async function mockApi(page: Page) {
  await page.route(`${API_URL}/**`, async (route) => {
    const url = new URL(route.request().url());
    const lastPathSegment = url.pathname.split('/').filter(Boolean).at(-1);

    if (lastPathSegment && /^\d+$/u.test(lastPathSegment)) {
      const id = Number(lastPathSegment);
      const item = id === 1 ? character(1, 'Rick Sanchez') : character(2, 'Morty Smith');

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(item),
      });
      return;
    }

    const pageNumber = Number(url.searchParams.get('page') ?? '1');
    const search = url.searchParams.get('name')?.toLowerCase() ?? '';
    const results = search
      ? [character(1, 'Rick Sanchez')]
      : pageNumber === 1
        ? [character(1, 'Rick Sanchez')]
        : [character(2, 'Morty Smith')];

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        info: {
          count: search ? 1 : 2,
          pages: search ? 1 : 2,
          next: !search && pageNumber === 1 ? `${API_URL}/?page=2` : null,
          prev: !search && pageNumber === 2 ? `${API_URL}/?page=1` : null,
        },
        results,
      }),
    });
  });
}

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});

test('paginates the catalog and keeps the current page in the URL', async ({ page }) => {
  await page.goto('/?page=1');

  await expect(page.getByRole('heading', { name: 'Rick Sanchez', level: 2 })).toBeVisible();
  await page.getByRole('link', { name: '2', exact: true }).click();

  await expect(page).toHaveURL((url) => new URL(url).searchParams.get('page') === '2');
  await expect(page.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();
});

test('opens a character detail route and closes it back to the same catalog page', async ({
  page,
}) => {
  await page.goto('/?page=1');

  await page.getByRole('link', { name: 'View Rick Sanchez' }).click();

  await expect(page).toHaveURL(
    (url) =>
      new URL(url).pathname === '/character/1' && new URL(url).searchParams.get('page') === '1',
  );
  await expect(page.getByRole('heading', { name: 'Rick Sanchez', level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'Close character details' }).click();

  await expect(page).toHaveURL(
    (url) => new URL(url).pathname === '/' && new URL(url).searchParams.get('page') === '1',
  );
  await expect(page.getByRole('link', { name: 'View Rick Sanchez' })).toBeVisible();
});

test('searches characters and reflects the query in the URL', async ({ page }) => {
  await page.goto('/?page=1');

  await page.getByRole('searchbox', { name: 'Search characters' }).fill('Rick');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page).toHaveURL(
    (url) =>
      new URL(url).searchParams.get('search') === 'Rick' &&
      new URL(url).searchParams.get('page') === '1',
  );
  await expect(page.getByRole('heading', { name: 'Rick Sanchez', level: 2 })).toBeVisible();
});

test('shows the 404 page for an unknown route and provides a return link', async ({ page }) => {
  await page.goto('/this-route-does-not-exist');

  await expect(page.getByRole('heading', { name: 'Page Not Found' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to Characters' }).click();

  await expect(page).toHaveURL(
    (url) => new URL(url).pathname === '/' && new URL(url).searchParams.get('page') === '1',
  );
  await expect(page.getByRole('heading', { name: 'Characters' })).toBeVisible();
});
