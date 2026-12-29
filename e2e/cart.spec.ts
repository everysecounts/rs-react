import { test, expect } from '@playwright/test';
import { addProductToCart, openCartPreview, openFullCart, PRODUCT_TITLE } from './helpers/cart';

test('adds a product to the cart and displays it in the preview', async ({ page }) => {
  await page.goto('/');
  await addProductToCart(page);
  await openCartPreview(page);

  const preview = page.getByRole('region', { name: 'Cart preview' });
  const cartItem = preview.getByRole('listitem').filter({ hasText: PRODUCT_TITLE });

  await expect(preview.getByText(PRODUCT_TITLE, { exact: true })).toBeVisible();
  await expect(preview.getByText('Quantity: 1', { exact: true })).toBeVisible();
  await expect(cartItem.getByText('$64.90', { exact: true })).toBeVisible();
});

test('updates product quantity and recalculates cart totals', async ({ page }) => {
  await page.goto('/');
  await addProductToCart(page);
  await openFullCart(page);

  const cartItem = page
    .locator('article')
    .filter({ has: page.getByRole('heading', { name: PRODUCT_TITLE, exact: true }) });

  const quantityControl = cartItem.getByRole('group', {
    name: `Quantity of ${PRODUCT_TITLE}`,
  });

  await quantityControl
    .getByRole('button', {
      name: `Increase quantity of ${PRODUCT_TITLE}`,
    })
    .click();

  await expect(quantityControl.locator('span[aria-live="polite"]')).toHaveText('2');
  await expect(cartItem.getByText('$129.80', { exact: true })).toBeVisible();

  const cartSummary = page.getByRole('complementary', { name: 'Cart summary' });

  await expect(cartSummary.getByText('$129.80', { exact: true })).toBeVisible();
  await expect(cartSummary.getByText('2', { exact: true })).toBeVisible();
});

test('persists cart contents across navigation and page reload', async ({ page }) => {
  await page.goto('/');
  await addProductToCart(page);

  const cartButton = page.getByRole('button', {
    name: /Shopping cart, 1 items/u,
  });

  await page.getByRole('link', { name: 'About', exact: true }).click();
  await expect(page).toHaveURL(/\/about$/u);
  await expect(cartButton).toBeVisible();

  await page.reload();
  await expect(cartButton).toBeVisible();

  await page.getByRole('link', { name: 'Shop', exact: true }).click();
  await expect(page).toHaveURL(/\/$/u);

  await openCartPreview(page);

  const preview = page.getByRole('region', { name: 'Cart preview' });

  await expect(preview.getByText(PRODUCT_TITLE, { exact: true })).toBeVisible();
  await expect(preview.getByText('Quantity: 1', { exact: true })).toBeVisible();
});
