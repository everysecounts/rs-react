import { describe, expect, it } from 'vitest';

import { getErrorMessage } from './getErrorMessage';
import { NetworkError } from './fetchWithNetworkError';

describe('getErrorMessage', () => {
  it('returns the NetworkError message', () => {
    const error = new NetworkError();

    expect(getErrorMessage(error)).toBe(error.message);
  });

  it('returns a regular Error message', () => {
    expect(getErrorMessage(new Error('Request failed'))).toBe('Request failed');
  });

  it('returns a fallback for non-Error values', () => {
    expect(getErrorMessage('failure')).toBe('Something went wrong. Please try again.');
    expect(getErrorMessage(null)).toBe('Something went wrong. Please try again.');
  });
});
