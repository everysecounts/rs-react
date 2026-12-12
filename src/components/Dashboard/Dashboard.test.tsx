import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Dashboard } from './Dashboard';

import type { SavedLocation, WeatherState } from '../../types/weather';

const weatherSuccess: WeatherState = {
  status: 'success',
  data: {
    city: 'London',
    latitude: 51.5072,
    longitude: -0.1276,
    units: 'metric',
    tempC: 20,
    code: 1,
    fetchedAt: 1000,
  },
};

const savedLondon: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5072,
  longitude: -0.1276,
  units: 'metric',
  status: 'success',
  weather: { tempC: 20, code: 1, fetchedAt: 1000 },
};

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Dashboard — rendering', () => {
  it('renders the dashboard title and search', () => {
    render(
      <Dashboard
        weatherState={{ status: 'idle' }}
        savedLocations={[]}
        dispatch={vi.fn()}
        onSearch={vi.fn()}
        onSaveLocation={vi.fn()}
      />,
    );

    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: /city/iu })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /test error boundary/iu })).toBeInTheDocument();
  });

  it('renders current weather and empty saved locations', () => {
    render(
      <Dashboard
        weatherState={weatherSuccess}
        savedLocations={[]}
        dispatch={vi.fn()}
        onSearch={vi.fn()}
        onSaveLocation={vi.fn()}
      />,
    );

    expect(screen.getByRole('heading', { name: 'London' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /save location/iu })).toBeEnabled();
    expect(screen.getByText(/your saved locations will appear here/iu)).toBeInTheDocument();
  });
});

describe('Dashboard — isCurrentWeatherSaved', () => {
  it('marks the save button as already saved when the location is in the list', () => {
    render(
      <Dashboard
        weatherState={weatherSuccess}
        savedLocations={[savedLondon]}
        dispatch={vi.fn()}
        onSearch={vi.fn()}
        onSaveLocation={vi.fn()}
      />,
    );

    expect(screen.getByRole('button', { name: /already saved/iu })).toBeDisabled();
  });

  it('keeps save enabled when coordinates match but units differ', () => {
    const imperialOnly: SavedLocation = { ...savedLondon, id: '2', units: 'imperial' };

    render(
      <Dashboard
        weatherState={weatherSuccess}
        savedLocations={[imperialOnly]}
        dispatch={vi.fn()}
        onSearch={vi.fn()}
        onSaveLocation={vi.fn()}
      />,
    );

    expect(screen.getByRole('button', { name: /save location/iu })).toBeEnabled();
  });

  it('does not mark as saved when weather is not successful', () => {
    render(
      <Dashboard
        weatherState={{ status: 'loading', city: 'London' }}
        savedLocations={[savedLondon]}
        dispatch={vi.fn()}
        onSearch={vi.fn()}
        onSaveLocation={vi.fn()}
      />,
    );

    expect(screen.queryByRole('button', { name: /save location/iu })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /already saved/iu })).not.toBeInTheDocument();
  });
});

describe('Dashboard — error boundary trigger', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('shows the error boundary fallback when Test Error Boundary is clicked', async () => {
    const user = userEvent.setup();

    render(
      <Dashboard
        weatherState={{ status: 'idle' }}
        savedLocations={[]}
        dispatch={vi.fn()}
        onSearch={vi.fn()}
        onSaveLocation={vi.fn()}
      />,
    );

    await user.click(screen.getByRole('button', { name: /test error boundary/iu }));

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/something went wrong/iu)).toBeInTheDocument();
  });

  it('restores results after Retry', async () => {
    const user = userEvent.setup();

    render(
      <Dashboard
        weatherState={{ status: 'idle' }}
        savedLocations={[]}
        dispatch={vi.fn()}
        onSearch={vi.fn()}
        onSaveLocation={vi.fn()}
      />,
    );

    await user.click(screen.getByRole('button', { name: /test error boundary/iu }));
    expect(screen.getByRole('alert')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /retry/iu }));

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /results/iu })).toBeInTheDocument();
  });
});
