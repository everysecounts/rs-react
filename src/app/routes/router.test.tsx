import { createMemoryRouter } from 'react-router';

import { routes } from './router';

function createRouter(path: string) {
  return createMemoryRouter(routes, {
    initialEntries: [path],
  });
}

function matchesRoute(path: string, routePath: string) {
  const router = createRouter(path);

  const result = router.state.matches.some((match) =>
    routePath === 'index' ? match.route.index : match.route.path === routePath,
  );

  router.dispose();

  return result;
}

describe('App routing', () => {
  it('matches the characters route at /', () => {
    expect(matchesRoute('/', 'index')).toBe(true);
  });

  it('matches the character details route', () => {
    expect(matchesRoute('/character/42', 'character/:id')).toBe(true);
  });

  it('matches the About route', () => {
    expect(matchesRoute('/about', 'about')).toBe(true);
  });

  it('matches the Not Found route for an unknown URL', () => {
    expect(matchesRoute('/unknown-route', '*')).toBe(true);
  });

  it('preserves query parameters in the URL', () => {
    const router = createRouter('/?page=2&search=rick');

    expect(router.state.location.search).toBe('?page=2&search=rick');

    router.dispose();
  });
});
