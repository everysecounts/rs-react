import { createMemoryRouter, type RouteObject } from 'react-router';

import { routes } from './router';

function withoutLoaders(routeList: RouteObject[]): RouteObject[] {
  return routeList.map((route) => {
    if (route.index) {
      return {
        ...route,
        loader: undefined,
      };
    }

    return {
      ...route,
      loader: undefined,
      children: route.children ? withoutLoaders(route.children) : undefined,
    };
  });
}

function createRouter(path: string) {
  return createMemoryRouter(withoutLoaders(routes), {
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
  it('matches the catalog route at /', () => {
    expect(matchesRoute('/', '/')).toBe(true);
  });

  it('matches the character details route nested under the catalog', () => {
    const router = createRouter('/character/42?page=2');
    const matches = router.state.matches;

    expect(matches).toHaveLength(3);
    expect(matches[1].route.children?.some((route) => route.path === 'character/:id')).toBe(true);
    expect(matches[2].route.path).toBe('character/:id');
    expect(router.state.location.search).toBe('?page=2');

    router.dispose();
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
