import { describe, expect, it } from 'vitest';
import { products } from './products';
import { selectCartItemCount, selectCartItemsWithProducts, selectCartTotal } from './selectors';

const firstProductId = products[0].id;
const secondProductId = products[1].id;

const state = {
  products,
  cartItems: [
    { productId: firstProductId, quantity: 2 },
    { productId: secondProductId, quantity: 1 },
  ],
};

describe('selectCartItemCount', () => {
  it('sums quantities rather than counting cart rows', () => {
    expect(selectCartItemCount(state)).toBe(3);
  });

  it('returns zero for an empty cart', () => {
    expect(selectCartItemCount({ products, cartItems: [] })).toBe(0);
  });
});

describe('selectCartTotal', () => {
  it('calculates the total using product prices and quantities', () => {
    const expectedTotal = products[0].price * 2 + products[1].price;

    expect(selectCartTotal(state)).toBeCloseTo(expectedTotal);
  });

  it('returns zero for an empty cart', () => {
    expect(selectCartTotal({ products, cartItems: [] })).toBe(0);
  });

  it('ignores cart entries whose product is missing from the catalog', () => {
    const stateWithUnknownProduct = {
      products,
      cartItems: [{ productId: -1, quantity: 3 }],
    };

    expect(selectCartTotal(stateWithUnknownProduct)).toBe(0);
  });
});

describe('selectCartItemsWithProducts', () => {
  it('combines cart quantities with matching product details', () => {
    const result = selectCartItemsWithProducts(state);

    expect(result).toHaveLength(2);
    expect(result[0]).toEqual({
      productId: firstProductId,
      quantity: 2,
      product: products[0],
    });
  });

  it('returns an empty array for an empty cart', () => {
    expect(selectCartItemsWithProducts({ products, cartItems: [] })).toEqual([]);
  });

  it('omits cart entries whose product is missing from the catalog', () => {
    const stateWithUnknownProduct = {
      products,
      cartItems: [{ productId: -1, quantity: 3 }],
    };

    expect(selectCartItemsWithProducts(stateWithUnknownProduct)).toEqual([]);
  });
});
