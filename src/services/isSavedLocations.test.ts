import { expect, it } from 'vitest';

import { isSavedLocations } from './isSavedLocations';

const validLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5072,
  longitude: -0.1276,
  units: 'metric',
  status: 'success',
  weather: {
    tempC: 18,
    code: 3,
    fetchedAt: 1000,
  },
};

it('accepts an empty array', () => {
  expect(isSavedLocations([])).toBe(true);
});

it('accepts valid saved locations', () => {
  expect(isSavedLocations([validLocation])).toBe(true);
});

it('accepts a location without weather data', () => {
  const locationWithoutWeather = {
    id: '1',
    name: 'London',
    latitude: 51.5072,
    longitude: -0.1276,
    units: 'metric',
    status: 'idle',
  };

  expect(isSavedLocations([locationWithoutWeather])).toBe(true);
});

it('rejects a non-array value', () => {
  expect(isSavedLocations(null)).toBe(false);
  expect(isSavedLocations({})).toBe(false);
});

it('rejects an invalid location id', () => {
  expect(isSavedLocations([{ ...validLocation, id: 1 }])).toBe(false);
});

it('rejects invalid coordinates', () => {
  expect(isSavedLocations([{ ...validLocation, latitude: Number.NaN }])).toBe(false);
  expect(isSavedLocations([{ ...validLocation, longitude: '0' }])).toBe(false);
});

it('rejects unsupported units', () => {
  expect(isSavedLocations([{ ...validLocation, units: 'kelvin' }])).toBe(false);
});

it('rejects unsupported status', () => {
  expect(isSavedLocations([{ ...validLocation, status: 'pending' }])).toBe(false);
});

it('rejects invalid weather data', () => {
  expect(
    isSavedLocations([
      {
        ...validLocation,
        weather: { tempC: '18', code: 3, fetchedAt: 1000 },
      },
    ]),
  ).toBe(false);
});

it('rejects invalid error values', () => {
  expect(isSavedLocations([{ ...validLocation, error: 123 }])).toBe(false);
});

it('rejects an array containing an invalid location', () => {
  expect(isSavedLocations([validLocation, { id: '2' }])).toBe(false);
});
