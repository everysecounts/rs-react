import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  selectCartItemCount,
  selectCartItemsWithProducts,
  selectCartTotal,
  useShopStore,
} from '@/store';
import { CartItem } from './CartItem';
import { CartSummary } from './CartSummary';
import { OrderConfirmationModal } from './OrderConfirmationModal';
import { useBodyScrollLock } from './useBodyScrollLock';
import styles from './Cart.module.scss';

function Cart() {
  const [isOrderConfirmed, setIsOrderConfirmed] = useState(false);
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

  useBodyScrollLock(isOrderConfirmed);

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
      <CartSummary
        itemCount={itemCount}
        total={total}
        onPlaceOrder={() => setIsOrderConfirmed(true)}
      />
      {isOrderConfirmed && <OrderConfirmationModal onClose={() => setIsOrderConfirmed(false)} />}
    </section>
  );
}

export { Cart };
