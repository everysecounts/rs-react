import { useMemo } from 'react';
import { Link } from 'react-router';
import { CartItem } from './CartItem';
import styles from './Cart.module.scss';
import {
  useShopStore,
  selectCartItemCount,
  selectCartItemsWithProducts,
  selectCartTotal,
} from '@/store';

function Cart() {
  const products = useShopStore((state) => state.products);
  const cartItems = useShopStore((state) => state.cartItems);
  const updateQuantity = useShopStore((state) => state.updateQuantity);
  const removeFromCart = useShopStore((state) => state.removeFromCart);
  const itemCount = useShopStore(selectCartItemCount);
  const total = useShopStore(selectCartTotal);
  const items = useMemo(
    () => selectCartItemsWithProducts({ products, cartItems }),
    [products, cartItems],
  );

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Your cart is empty.</p>
        <Link className={styles.shopLink} to="/">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <section className={styles.cart} aria-label="Shopping cart">
      <div className={styles.items}>
        {items.map(({ product, productId, quantity }) => (
          <CartItem
            key={productId}
            product={product}
            quantity={quantity}
            onQuantityChange={(nextQuantity) => updateQuantity(productId, nextQuantity)}
            onRemove={() => removeFromCart(productId)}
          />
        ))}
      </div>

      <aside className={styles.summary} aria-label="Cart summary">
        <div className={styles.summaryRow}>
          <span>Items</span>
          <strong>{itemCount}</strong>
        </div>
        <div className={styles.summaryTotal}>
          <span>Total</span>
          <strong>${total.toFixed(2)}</strong>
        </div>
      </aside>
    </section>
  );
}

export { Cart };
