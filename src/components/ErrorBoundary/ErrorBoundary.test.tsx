import { useState, type ReactElement } from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import { ErrorBoundary } from './ErrorBoundary';

function BrokenComponent(): ReactElement {
  throw new Error('Rendering failed');
}

interface BoundaryTestProps {
  shouldThrow: boolean;
}

function BoundaryTest({ shouldThrow }: BoundaryTestProps) {
  if (shouldThrow) {
    return <BrokenComponent />;
  }

  return <p>Results are available.</p>;
}

function BoundaryHarness() {
  const [shouldThrow, setShouldThrow] = useState(true);

  return (
    <ErrorBoundary onReset={() => setShouldThrow(false)}>
      <BoundaryTest shouldThrow={shouldThrow} />
    </ErrorBoundary>
  );
}

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('renders children when there is no error', () => {
  render(
    <ErrorBoundary onReset={vi.fn()}>
      <p>Weather results</p>
    </ErrorBoundary>,
  );

  expect(screen.getByText('Weather results')).toBeInTheDocument();
});

it('renders fallback when a child throws', () => {
  render(
    <ErrorBoundary onReset={vi.fn()}>
      <BrokenComponent />
    </ErrorBoundary>,
  );

  expect(screen.getByRole('alert')).toBeInTheDocument();
  expect(screen.getByText(/something went wrong/iu)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /retry/iu })).toBeInTheDocument();
});

it('logs the rendering error', () => {
  render(
    <ErrorBoundary onReset={vi.fn()}>
      <BrokenComponent />
    </ErrorBoundary>,
  );

  expect(console.error).toHaveBeenCalledWith(
    'Error caught by ErrorBoundary:',
    expect.any(Error),
    expect.any(String),
  );
});

it('calls onReset and restores children after Retry', async () => {
  const user = userEvent.setup();

  render(<BoundaryHarness />);

  expect(screen.getByRole('alert')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: /retry/iu }));

  expect(screen.getByText('Results are available.')).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});
