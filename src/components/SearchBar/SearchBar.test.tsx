import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';

import { SearchBar } from './SearchBar';

import type { SearchData } from '../../types/weather';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('renders city input, units selector and submit button', () => {
  render(<SearchBar onSearch={vi.fn()} />);

  expect(screen.getByRole('textbox', { name: /city/iu })).toBeInTheDocument();
  expect(screen.getByRole('combobox', { name: /units/iu })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /search/iu })).toBeInTheDocument();
});

it('updates the controlled city input', async () => {
  const user = userEvent.setup();

  render(<SearchBar onSearch={vi.fn()} />);

  const input = screen.getByRole('textbox', { name: /city/iu });

  await user.type(input, 'London');

  expect(input).toHaveValue('London');
});

it('updates the selected units', async () => {
  const user = userEvent.setup();

  render(<SearchBar onSearch={vi.fn()} />);

  const select = screen.getByRole('combobox', { name: /units/iu });

  await user.selectOptions(select, 'imperial');

  expect(select).toHaveValue('imperial');
});

it('submits trimmed city and selected units', async () => {
  const user = userEvent.setup();
  const onSearch = vi.fn<(data: SearchData) => void>();

  render(<SearchBar onSearch={onSearch} />);

  await user.type(screen.getByRole('textbox', { name: /city/iu }), '  London  ');
  await user.selectOptions(screen.getByRole('combobox', { name: /units/iu }), 'imperial');
  await user.click(screen.getByRole('button', { name: /search/iu }));

  expect(onSearch).toHaveBeenCalledTimes(1);
  expect(onSearch).toHaveBeenCalledWith({
    city: 'London',
    units: 'imperial',
  });
});

it('submits the form when Enter is pressed', async () => {
  const user = userEvent.setup();
  const onSearch = vi.fn<(data: SearchData) => void>();

  render(<SearchBar onSearch={onSearch} />);

  const input = screen.getByRole('textbox', { name: /city/iu });

  await user.type(input, 'Berlin{Enter}');

  expect(onSearch).toHaveBeenCalledTimes(1);
  expect(onSearch).toHaveBeenCalledWith({
    city: 'Berlin',
    units: 'metric',
  });
});

it('does not submit an empty city', async () => {
  const user = userEvent.setup();
  const onSearch = vi.fn();

  render(<SearchBar onSearch={onSearch} />);

  await user.click(screen.getByRole('button', { name: /search/iu }));

  expect(onSearch).not.toHaveBeenCalled();
});

it('does not submit a city containing only whitespace', async () => {
  const user = userEvent.setup();
  const onSearch = vi.fn();

  render(<SearchBar onSearch={onSearch} />);

  await user.type(screen.getByRole('textbox', { name: /city/iu }), '   ');
  await user.click(screen.getByRole('button', { name: /search/iu }));

  expect(onSearch).not.toHaveBeenCalled();
});
