import { test, expect } from '@playwright/test';

test.describe('Application', () => {
  test('opens the shop and displays the product catalog', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/mini-shop/iu);
    await expect(page.getByRole('heading', { name: 'Products', exact: true })).toBeVisible();
    await expect(page.getByRole('article').first()).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  });
});
