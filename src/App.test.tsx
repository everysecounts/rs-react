import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { App } from './App';

const savedLocation = {
  id: 'saved-1',
  name: 'Paris',
  latitude: 48.8566,
  longitude: 2.3522,
  units: 'metric',
  status: 'success',
  weather: {
    tempC: 18,
    code: 3,
    fetchedAt: 1000,
  },
};

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  vi.restoreAllMocks();
});

describe('App — initial rendering and persistence', () => {
  it('renders the dashboard', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: /city/iu })).toBeInTheDocument();
  });

  it('restores saved locations from localStorage', () => {
    window.localStorage.setItem('saved-locations', JSON.stringify([savedLocation]));

    render(<App />);

    expect(screen.getByRole('heading', { name: 'Paris' })).toBeInTheDocument();
    expect(screen.getByText(/18\.0 °C/u)).toBeInTheDocument();
  });
});

describe('App — successful search', () => {
  it('searches for a city and saves the weather result', async () => {
    const user = userEvent.setup();

    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            results: [{ name: 'London', latitude: 51.5072, longitude: -0.1276 }],
          }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            current: { temperature_2m: 20, weather_code: 1 },
          }),
          { status: 200 },
        ),
      );

    render(<App />);

    await user.type(screen.getByRole('textbox', { name: /city/iu }), 'London');
    await user.click(screen.getByRole('button', { name: /^search$/iu }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'London' })).toBeInTheDocument();
    });

    expect(screen.getByText(/20\.0 °C/u)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /save location/iu }));

    expect(screen.getAllByRole('heading', { name: 'London' })).toHaveLength(2);

    await waitFor(() => {
      const storedValue = window.localStorage.getItem('saved-locations');

      expect(storedValue).not.toBeNull();
      expect(storedValue).toContain('"name":"London"');
    });
  });
});

describe('App — search errors', () => {
  it('shows an error when the city search fails', async () => {
    const user = userEvent.setup();

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ results: [] }), { status: 200 }),
    );

    render(<App />);

    await user.type(screen.getByRole('textbox', { name: /city/iu }), 'Unknown');
    await user.click(screen.getByRole('button', { name: /^search$/iu }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'City "Unknown" not found. Check the spelling and try again.',
    );
  });
});
