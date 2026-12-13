import { describe, expect, it } from 'vitest';

import { formatUpdatedAt } from './formatUpdatedAt';

describe('formatUpdatedAt', () => {
  it('formats a timestamp as local time in hours and minutes', () => {
    const timestamp = new Date(2026, 11, 15, 16, 42).getTime();

    expect(formatUpdatedAt(timestamp)).toBe(
      new Intl.DateTimeFormat(undefined, {
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(timestamp)),
    );
  });
});
