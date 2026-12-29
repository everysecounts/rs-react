import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from './ThemeProvider';
import { ThemeToggle } from '@/components/ThemeToggle';

const THEME_STORAGE_KEY = 'mini-shop-theme';

function renderThemeToggle() {
  return render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  );
}

function resetThemeEnvironment() {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
}

beforeEach(resetThemeEnvironment);
afterEach(() => {
  delete document.documentElement.dataset.theme;
});

describe('ThemeProvider — theme switching', () => {
  it('applies the light theme by default', () => {
    renderThemeToggle();

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument();
  });

  it('updates the app theme when the toggle is activated', () => {
    renderThemeToggle();

    fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument();
  });

  it('can switch back to the light theme', () => {
    renderThemeToggle();

    fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
    fireEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }));

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });
});

describe('ThemeProvider — localStorage persistence', () => {
  it('restores the saved dark theme', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    renderThemeToggle();

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument();
  });

  it('restores the saved light theme', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    renderThemeToggle();

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument();
  });

  it('persists the selected theme in localStorage', () => {
    renderThemeToggle();

    fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));

    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });
});
