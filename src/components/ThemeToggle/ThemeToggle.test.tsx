import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@/app/ThemeProvider';
import { ThemeToggle } from './ThemeToggle';

describe('ThemeToggle', () => {
  it('shows a sun icon while the light theme is active', () => {
    const { container } = render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument();
    expect(container.querySelector('[data-theme-icon="sun"]')).toBeInTheDocument();
  });
});
