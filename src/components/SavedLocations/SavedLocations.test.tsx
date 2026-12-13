import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { SavedLocations } from './SavedLocations';

import { formatUpdatedAt } from '../../services/formatUpdatedAt';

import type { SavedLocation } from '../../types/weather';
import type { SavedLocationsAction } from '../../reducers/savedLocations';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const locations: SavedLocation[] = [
  {
    id: '1',
    name: 'London',
    latitude: 51.5072,
    longitude: -0.1276,
    units: 'metric',
    status: 'success',
    weather: { tempC: 18, code: 3, fetchedAt: 1000 },
  },
  {
    id: '2',
    name: 'Paris',
    latitude: 48.8566,
    longitude: 2.3522,
    units: 'imperial',
    status: 'success',
    weather: { tempC: 18, code: 3, fetchedAt: 1000 },
  },
];

describe('SavedLocations — rendering', () => {
  it('renders the empty state', () => {
    render(<SavedLocations locations={[]} dispatch={vi.fn()} />);

    expect(screen.getByText(/your saved locations will appear here/iu)).toBeInTheDocument();
  });

  it('renders all saved locations', () => {
    render(<SavedLocations locations={locations} dispatch={vi.fn()} />);

    expect(screen.getByRole('heading', { name: 'London' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Paris' })).toBeInTheDocument();
  });

  it('displays saved weather and units', () => {
    render(<SavedLocations locations={locations} dispatch={vi.fn()} />);

    expect(screen.getByText(/18\.0 °C/u)).toBeInTheDocument();
    expect(screen.getByText(/64\.4 °F/u)).toBeInTheDocument();
    expect(screen.getAllByText('Overcast')).toHaveLength(2);
    expect(screen.getAllByText(`Updated at ${formatUpdatedAt(1000)}`)).toHaveLength(2);
  });

  it('displays an individual location error', () => {
    const errorLocation: SavedLocation = {
      ...locations[1],
      status: 'error',
      weather: undefined,
      error: 'Unable to fetch weather.',
    };

    render(<SavedLocations locations={[errorLocation]} dispatch={vi.fn()} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Unable to fetch weather.');
  });
});

describe('SavedLocations — actions', () => {
  it('dispatches REMOVE_LOCATION for the selected location', async () => {
    const user = userEvent.setup();
    const dispatch = vi.fn<(action: SavedLocationsAction) => void>();

    render(<SavedLocations locations={locations} dispatch={dispatch} />);

    await user.click(screen.getByRole('button', { name: /remove london/iu }));

    expect(dispatch).toHaveBeenCalledWith({
      type: 'REMOVE_LOCATION',
      payload: { id: '1' },
    });
  });

  it('dispatches REFETCH_START for the selected location', async () => {
    const user = userEvent.setup();
    const dispatch = vi.fn<(action: SavedLocationsAction) => void>();

    render(<SavedLocations locations={locations} dispatch={dispatch} />);

    const refreshButtons = screen.getAllByRole('button', { name: /refresh/iu });

    await user.click(refreshButtons[0]);

    expect(dispatch).toHaveBeenCalledWith({
      type: 'REFETCH_START',
      payload: { id: '1' },
    });
  });

  it('disables refresh while a location is loading', () => {
    const loadingLocations: SavedLocation[] = [{ ...locations[0], status: 'loading' }];

    render(<SavedLocations locations={loadingLocations} dispatch={vi.fn()} />);

    expect(screen.getByRole('button', { name: /updating/iu })).toBeDisabled();
  });
});
