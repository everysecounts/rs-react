import { test, expect } from '@playwright/test';

test.describe('Theme preference', () => {
  test('switches to dark theme and restores the preference after reload', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Switch to dark theme', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(
      page.getByRole('button', { name: 'Switch to light theme', exact: true }),
    ).toBeVisible();

    await page.reload();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(
      page.getByRole('button', { name: 'Switch to light theme', exact: true }),
    ).toBeVisible();
  });
});
