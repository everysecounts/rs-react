import { createBrowserRouter, type RouteObject } from 'react-router';
import { App } from '@/app';
import { AboutPage } from '@/pages/about';
import { CharacterDetailsPage, characterLoader } from '@/pages/character-details';
import { charactersLoader, CharactersPage } from '@/pages/characters';
import { NotFoundPage } from '@/pages/not-found';
import { RouteError } from '@/components/RouteError';

const routes = [
  {
    path: '/',
    Component: App,
    ErrorBoundary: RouteError,
    children: [
      {
        path: '/',
        Component: CharactersPage,
        loader: charactersLoader,
        children: [
          { path: 'character/:id', Component: CharacterDetailsPage, loader: characterLoader },
        ],
      },
      { path: 'about', Component: AboutPage },
    ],
  },
  { path: '*', Component: NotFoundPage },
] satisfies RouteObject[];

const router = createBrowserRouter(routes);

export { router, routes };
