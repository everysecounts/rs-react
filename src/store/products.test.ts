import { describe, expect, it } from 'vitest';
import { products } from './products';

const allowedCategories = ['lighting', 'drinkware', 'home', 'tech', 'plants'];

describe('product catalog data', () => {
  it('contains products', () => {
    expect(products.length).toBeGreaterThan(0);
  });

  it('contains unique product identifiers', () => {
    const productIds = products.map(({ id }) => id);

    expect(new Set(productIds).size).toBe(productIds.length);
  });

  it('has a valid title, description, and image alternative text for every product', () => {
    products.forEach((product) => {
      expect(product.title.trim()).not.toBe('');
      expect(product.description.trim()).not.toBe('');
      expect(product.imageAlt.trim()).not.toBe('');
    });
  });

  it('has positive finite prices', () => {
    products.forEach(({ price }) => {
      expect(Number.isFinite(price)).toBe(true);
      expect(price).toBeGreaterThan(0);
    });
  });

  it('uses only supported product categories', () => {
    products.forEach(({ category }) => {
      expect(allowedCategories).toContain(category);
    });
  });

  it('uses relative paths for product images', () => {
    products.forEach(({ image }) => {
      expect(image).toMatch(/^images\/products\/.+\.webp$/u);
    });
  });
});
