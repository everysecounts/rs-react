import { createBrowserRouter, type RouteObject } from 'react-router';
import { App } from '@/app/App';
import { AboutPage } from '@/pages/about';
import { CharacterDetailsPage } from '@/pages/character-details';
import { characterLoader } from '@/pages/character-details/characterLoader';
import { CharactersPage } from '@/pages/characters';
import { charactersLoader } from '@/pages/characters/charactersLoader';
import { NotFoundPage } from '@/pages/not-found';
import { RouteError } from '@/components/RouteError/RouteError';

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
