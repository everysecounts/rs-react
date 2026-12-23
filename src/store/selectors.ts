import type { CartItem, Product } from '@/types';

interface CartState {
  products: Product[];
  cartItems: CartItem[];
}

function selectCartItemCount({ cartItems }: CartState): number {
  return cartItems.reduce((total, item) => total + item.quantity, 0);
}

function selectCartTotal({ products, cartItems }: CartState): number {
  return cartItems.reduce((total, item) => {
    const product = products.find(({ id }) => id === item.productId);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function selectCartItemsWithProducts({ products, cartItems }: CartState) {
  return cartItems.flatMap((item) => {
    const product = products.find(({ id }) => id === item.productId);
    return product ? [{ ...item, product }] : [];
  });
}

export { selectCartItemCount, selectCartTotal, selectCartItemsWithProducts };
