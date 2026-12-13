import { describe, expect, it } from 'vitest';

import { getWeatherDescription } from './weatherCodes';

describe('getWeatherDescription', () => {
  it.each([
    [0, 'Clear sky'],
    [1, 'Mainly clear'],
    [2, 'Partly cloudy'],
    [3, 'Overcast'],
    [45, 'Fog'],
    [61, 'Slight rain'],
    [71, 'Slight snowfall'],
    [95, 'Thunderstorm'],
    [97, 'Heavy thunderstorm'],
    [99, 'Thunderstorm with heavy hail'],
  ])('returns description for weather code %i', (code, description) => {
    expect(getWeatherDescription(code)).toBe(description);
  });

  it('returns fallback for unknown weather code', () => {
    expect(getWeatherDescription(100)).toBe('Unknown weather');
  });
});
