import { beforeEach, describe, expect, it } from 'vitest';
import { products } from './products';
import { useShopStore } from './shopStore';

const firstProductId = products[0].id;
const secondProductId = products[1].id;

const resetCart = () => {
  localStorage.clear();
  useShopStore.setState({ cartItems: [] });
  localStorage.clear();
};

beforeEach(resetCart);

describe('adding products to cart', () => {
  it('adds a product with an initial quantity of one', () => {
    useShopStore.getState().addToCart(firstProductId);

    expect(useShopStore.getState().cartItems).toEqual([{ productId: firstProductId, quantity: 1 }]);
  });

  it('increments quantity when the same product is added again', () => {
    const { addToCart } = useShopStore.getState();

    addToCart(firstProductId);
    addToCart(firstProductId);

    expect(useShopStore.getState().cartItems[0].quantity).toBe(2);
  });

  it('keeps different products as separate cart items', () => {
    const { addToCart } = useShopStore.getState();

    addToCart(firstProductId);
    addToCart(secondProductId);

    expect(useShopStore.getState().cartItems).toHaveLength(2);
  });

  it('does not add an unknown product', () => {
    useShopStore.getState().addToCart(-1);

    expect(useShopStore.getState().cartItems).toEqual([]);
  });
});

describe('removing products from cart', () => {
  it('removes a product from the cart', () => {
    const { addToCart, removeFromCart } = useShopStore.getState();

    addToCart(firstProductId);
    removeFromCart(firstProductId);

    expect(useShopStore.getState().cartItems).toEqual([]);
  });

  it('does not change the cart when removing an absent product', () => {
    useShopStore.getState().addToCart(firstProductId);
    useShopStore.getState().removeFromCart(secondProductId);

    expect(useShopStore.getState().cartItems).toHaveLength(1);
  });
});

describe('updating cart item quantity', () => {
  it('updates the quantity of an existing cart item', () => {
    const { addToCart, updateQuantity } = useShopStore.getState();

    addToCart(firstProductId);
    updateQuantity(firstProductId, 4);

    expect(useShopStore.getState().cartItems[0].quantity).toBe(4);
  });

  it('removes an item when its quantity is zero', () => {
    const { addToCart, updateQuantity } = useShopStore.getState();

    addToCart(firstProductId);
    updateQuantity(firstProductId, 0);

    expect(useShopStore.getState().cartItems).toEqual([]);
  });

  it('removes an item when its quantity is negative', () => {
    const { addToCart, updateQuantity } = useShopStore.getState();

    addToCart(firstProductId);
    updateQuantity(firstProductId, -2);

    expect(useShopStore.getState().cartItems).toEqual([]);
  });

  it('does not add an absent item when updating its quantity', () => {
    useShopStore.getState().updateQuantity(firstProductId, 3);

    expect(useShopStore.getState().cartItems).toEqual([]);
  });
});

describe('clearing cart', () => {
  it('clears all cart items', () => {
    const { addToCart, clearCart } = useShopStore.getState();

    addToCart(firstProductId);
    addToCart(secondProductId);
    clearCart();

    expect(useShopStore.getState().cartItems).toEqual([]);
  });
});

describe('cart persistence', () => {
  it('persists cart items after adding a product', () => {
    useShopStore.getState().addToCart(firstProductId);

    const storedValue = localStorage.getItem('mini-shop-cart');

    expect(storedValue).not.toBeNull();
    expect(JSON.parse(storedValue ?? '{}')).toEqual({
      state: { cartItems: [{ productId: firstProductId, quantity: 1 }] },
      version: 0,
    });
  });

  it('persists quantity changes', () => {
    const { addToCart, updateQuantity } = useShopStore.getState();

    addToCart(firstProductId);
    updateQuantity(firstProductId, 3);

    const storedValue = localStorage.getItem('mini-shop-cart');
    const persistedState = JSON.parse(storedValue ?? '{}');

    expect(persistedState.state.cartItems).toEqual([{ productId: firstProductId, quantity: 3 }]);
  });
});

describe('cart rehydration', () => {
  it('restores cart items from localStorage', async () => {
    useShopStore.setState({ cartItems: [] });
    localStorage.setItem(
      'mini-shop-cart',
      JSON.stringify({
        state: { cartItems: [{ productId: firstProductId, quantity: 4 }] },
        version: 0,
      }),
    );
    await useShopStore.persist.rehydrate();

    expect(useShopStore.getState().cartItems).toEqual([{ productId: firstProductId, quantity: 4 }]);
  });

  it('does not persist the product catalog or store actions', () => {
    useShopStore.getState().addToCart(firstProductId);

    const storedValue = localStorage.getItem('mini-shop-cart');
    const persistedState = JSON.parse(storedValue ?? '{}');

    expect(Object.keys(persistedState.state)).toEqual(['cartItems']);
  });
});
