import { createBrowserRouter, type RouteObject } from 'react-router';

import { App } from '@/app/App';
import { AboutPage } from '@/pages/about';
import { CharacterDetailsPage } from '@/pages/character-details';
import { CharactersPage } from '@/pages/characters';
import { NotFoundPage } from '@/pages/not-found';

const routes = [
  {
    path: '/',
    Component: App,
    children: [
      {
        Component: CharactersPage,
        children: [
          {
            index: true,
            Component: () => null,
          },
          {
            path: 'character/:id',
            Component: CharacterDetailsPage,
          },
        ],
      },
      {
        path: 'about',
        Component: AboutPage,
      },
    ],
  },
  {
    path: '*',
    Component: NotFoundPage,
  },
] satisfies RouteObject[];

const router = createBrowserRouter(routes);

export { router, routes };
