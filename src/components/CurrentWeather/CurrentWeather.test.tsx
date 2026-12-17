import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { CurrentWeather } from './CurrentWeather';

import { formatUpdatedAt } from '../../services/formatUpdatedAt';

import type { WeatherData, WeatherState } from '../../types/weather';

const weatherData: WeatherData = {
  city: 'London',
  latitude: 51.5072,
  longitude: -0.1276,
  units: 'metric',
  tempC: 20,
  code: 1,
  fetchedAt: 1000,
};

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('CurrentWeather — states', () => {
  it('renders the idle state', () => {
    const state: WeatherState = { status: 'idle' };

    render(<CurrentWeather state={state} onSave={vi.fn()} isSaved={false} />);

    expect(screen.getByText(/search for a city/iu)).toBeInTheDocument();
  });

  it('renders the loading state', () => {
    const state: WeatherState = { status: 'loading', city: 'London' };

    render(<CurrentWeather state={state} onSave={vi.fn()} isSaved={false} />);

    expect(screen.getByText(/loading weather for london/iu)).toBeInTheDocument();
  });

  it('renders the error state', () => {
    const state: WeatherState = { status: 'error', message: 'City not found.' };

    render(<CurrentWeather state={state} onSave={vi.fn()} isSaved={false} />);

    expect(screen.getByRole('alert')).toHaveTextContent('City not found.');
  });
});

describe('CurrentWeather — weather display', () => {
  it('renders successful weather data in Celsius', () => {
    const state: WeatherState = { status: 'success', data: weatherData };

    render(<CurrentWeather state={state} onSave={vi.fn()} isSaved={false} />);

    expect(screen.getByRole('heading', { name: 'London' })).toBeInTheDocument();
    expect(screen.getByText(/20\.0 °C/u)).toBeInTheDocument();
    expect(screen.getByText('Mainly clear')).toBeInTheDocument();
    expect(
      screen.getByText(`Updated at ${formatUpdatedAt(weatherData.fetchedAt)}`),
    ).toBeInTheDocument();
  });

  it('converts Celsius to Fahrenheit for imperial display', () => {
    const state: WeatherState = {
      status: 'success',
      data: { ...weatherData, units: 'imperial' },
    };

    render(<CurrentWeather state={state} onSave={vi.fn()} isSaved={false} />);

    expect(screen.getByText(/68\.0 °F/u)).toBeInTheDocument();
  });
});

describe('CurrentWeather — saving', () => {
  it('calls onSave when Save location is clicked', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    const state: WeatherState = { status: 'success', data: weatherData };

    render(<CurrentWeather state={state} onSave={onSave} isSaved={false} />);

    await user.click(screen.getByRole('button', { name: /save location/iu }));

    expect(onSave).toHaveBeenCalledOnce();
  });

  it('disables the save button when the location is already saved', () => {
    const state: WeatherState = { status: 'success', data: weatherData };

    render(<CurrentWeather state={state} onSave={vi.fn()} isSaved />);

    expect(screen.getByRole('button', { name: /already saved/iu })).toBeDisabled();
  });
});
