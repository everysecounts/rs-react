import { expect, type Locator, type Page } from '@playwright/test';

export const PRODUCT_TITLE = 'Mushroom Table Lamp';

export function getProductCard(page: Page, productTitle = PRODUCT_TITLE): Locator {
  return page
    .locator('article')
    .filter({ has: page.getByRole('heading', { name: productTitle, exact: true }) });
}

export async function addProductToCart(page: Page, productTitle = PRODUCT_TITLE): Promise<void> {
  const productCard = getProductCard(page, productTitle);

  await expect(productCard).toBeVisible();
  await productCard.getByRole('button', { name: 'Add to cart', exact: true }).click();
}

export async function openCartPreview(page: Page): Promise<void> {
  await page.getByRole('button', { name: /Shopping cart,/u }).click();
  await expect(page.getByRole('region', { name: 'Cart preview' })).toBeVisible();
}

export async function openFullCart(page: Page): Promise<void> {
  await openCartPreview(page);
  await page.getByRole('link', { name: 'View full cart', exact: true }).click();
  await expect(page).toHaveURL(/\/cart$/u);
  await expect(page.getByRole('heading', { name: 'Shopping cart', exact: true })).toBeVisible();
}
