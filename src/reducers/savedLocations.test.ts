import { describe, expect, it } from 'vitest';

import { savedLocationsReducer } from './savedLocations';

import type { SavedLocation, WeatherObservation } from '../types/weather';

function createLocation(overrides: Partial<SavedLocation> = {}): SavedLocation {
  return {
    id: 'location-1',
    name: 'London',
    latitude: 51.5072,
    longitude: -0.1276,
    units: 'metric',
    weather: {
      tempC: 18,
      code: 3,
      fetchedAt: 1000,
    },
    status: 'success',
    ...overrides,
  };
}

const initialLocations: SavedLocation[] = [
  createLocation(),
  createLocation({
    id: 'location-2',
    name: 'Paris',
    latitude: 48.8566,
    longitude: 2.3522,
  }),
];

const updatedWeather: WeatherObservation = {
  tempC: 22,
  code: 1,
  fetchedAt: 2000,
};

describe('ADD_LOCATION', () => {
  it('adds a new location', () => {
    const newLocation = createLocation({
      id: 'location-3',
      name: 'Berlin',
      latitude: 52.52,
      longitude: 13.405,
    });

    const result = savedLocationsReducer(initialLocations, {
      type: 'ADD_LOCATION',
      payload: newLocation,
    });

    expect(result).toHaveLength(3);
    expect(result[2]).toEqual(newLocation);
    expect(initialLocations).toHaveLength(2);
    expect(result).not.toBe(initialLocations);
  });

  it('does not add a location with the same coordinates and units', () => {
    const duplicate = createLocation({
      id: 'location-3',
      name: 'London duplicate',
    });

    const result = savedLocationsReducer(initialLocations, {
      type: 'ADD_LOCATION',
      payload: duplicate,
    });

    expect(result).toBe(initialLocations);
    expect(result).toHaveLength(2);
  });

  it('allows the same coordinates with different units', () => {
    const imperialLocation = createLocation({
      id: 'location-3',
      units: 'imperial',
    });

    const result = savedLocationsReducer(initialLocations, {
      type: 'ADD_LOCATION',
      payload: imperialLocation,
    });

    expect(result).toHaveLength(3);
    expect(result[2]).toEqual(imperialLocation);
  });
});

describe('REMOVE_LOCATION', () => {
  it('removes only the location with the specified id', () => {
    const result = savedLocationsReducer(initialLocations, {
      type: 'REMOVE_LOCATION',
      payload: { id: 'location-1' },
    });

    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(initialLocations[1]);
    expect(initialLocations).toHaveLength(2);
  });
});

describe('REFETCH_START', () => {
  it('sets only the selected location status to loading', () => {
    const result = savedLocationsReducer(initialLocations, {
      type: 'REFETCH_START',
      payload: { id: 'location-1' },
    });

    expect(result[0].status).toBe('loading');
    expect(result[0].error).toBeUndefined();
    expect(result[1]).toEqual(initialLocations[1]);
    expect(result[1]).toBe(initialLocations[1]);
    expect(initialLocations[0].status).toBe('success');
  });
});

describe('REFETCH_SUCCESS', () => {
  it('updates weather and status only for the selected location', () => {
    const result = savedLocationsReducer(initialLocations, {
      type: 'REFETCH_SUCCESS',
      payload: {
        id: 'location-1',
        weather: updatedWeather,
      },
    });

    expect(result[0].weather).toEqual(updatedWeather);
    expect(result[0].status).toBe('success');
    expect(result[0].error).toBeUndefined();
    expect(result[1]).toBe(initialLocations[1]);
    expect(initialLocations[0].weather).toEqual({
      tempC: 18,
      code: 3,
      fetchedAt: 1000,
    });
  });
});

describe('REFETCH_ERROR', () => {
  it('sets the error only for the selected location', () => {
    const result = savedLocationsReducer(initialLocations, {
      type: 'REFETCH_ERROR',
      payload: {
        id: 'location-1',
        error: 'Unable to fetch weather.',
      },
    });

    expect(result[0].status).toBe('error');
    expect(result[0].error).toBe('Unable to fetch weather.');
    expect(result[1]).toBe(initialLocations[1]);
    expect(initialLocations[0].status).toBe('success');
    expect(initialLocations[0].error).toBeUndefined();
  });
});
