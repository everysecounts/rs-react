import { describe, expect, it } from 'vitest';
import { products } from './products';
import { useShopStore } from './shopStore';

describe('shop store catalog', () => {
  it('uses the product catalog as its initial state', () => {
    expect(useShopStore.getState().products).toBe(products);
  });
});
