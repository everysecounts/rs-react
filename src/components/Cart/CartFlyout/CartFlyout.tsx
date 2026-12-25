import { useCallback, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import {
  selectCartItemCount,
  selectCartItemsWithProducts,
  selectCartTotal,
  useShopStore,
} from '@/store';
import { useCartFlyoutDismiss } from './useCartFlyoutDismiss';
import styles from './CartFlyout.module.scss';

type CartPreviewItems = ReturnType<typeof selectCartItemsWithProducts>;

interface CartFlyoutPanelProps {
  items: CartPreviewItems;
  itemCount: number;
  total: number;
  onClose: () => void;
}

interface CartTriggerProps {
  itemCount: number;
  total: number;
  isOpen?: boolean;
  onClick?: () => void;
}

function CartIcon() {
  return (
    <svg className={styles.cartIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 1.9-1.4L22 8H6" />
      <circle cx="10" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  );
}

function DesktopCartTrigger({ itemCount, total, isOpen, onClick }: CartTriggerProps) {
  return (
    <button
      className={styles.trigger}
      type="button"
      aria-label={`Shopping cart, ${itemCount} items, total $${total.toFixed(2)}`}
      aria-expanded={isOpen}
      aria-controls="cart-flyout"
      onClick={onClick}
    >
      <CartIcon />
      <span className={styles.itemCount}>{itemCount}</span>
      <span className={styles.triggerTotal}>${total.toFixed(2)}</span>
    </button>
  );
}

function MobileCartTrigger({ itemCount, total }: CartTriggerProps) {
  return (
    <Link
      className={styles.mobileTrigger}
      to="/cart"
      aria-label={`Open cart, ${itemCount} items, total $${total.toFixed(2)}`}
    >
      <CartIcon />
      <span className={styles.itemCount}>{itemCount}</span>
      <span className={styles.mobileTotal}>${total.toFixed(2)}</span>
    </Link>
  );
}

function CartFlyoutItem({ product, quantity }: CartPreviewItems[number]) {
  return (
    <li className={styles.item}>
      <img
        className={styles.image}
        src={`${import.meta.env.BASE_URL}${product.image}`}
        alt={product.imageAlt}
      />
      <div className={styles.details}>
        <span className={styles.title}>{product.title}</span>
        <span className={styles.quantity}>Quantity: {quantity}</span>
      </div>
      <strong className={styles.price}>${(product.price * quantity).toFixed(2)}</strong>
    </li>
  );
}

function CartFlyoutPanel({ items, itemCount, total, onClose }: CartFlyoutPanelProps) {
  const { pathname } = useLocation();
  const isCartPage = pathname === '/cart';

  return (
    <section className={styles.panel} id="cart-flyout" aria-label="Cart preview">
      <div className={styles.heading}>
        <h2>Your cart</h2>
        <button
          className={styles.close}
          type="button"
          aria-label="Close cart preview"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      {items.length === 0 ? (
        <p className={styles.empty}>Your cart is empty.</p>
      ) : (
        <ul className={styles.items}>
          {items.map((item) => (
            <CartFlyoutItem key={item.productId} {...item} />
          ))}
        </ul>
      )}
      <div className={styles.summary}>
        <span>{itemCount} items</span>
        <strong>${total.toFixed(2)}</strong>
      </div>
      {!isCartPage && (
        <Link className={styles.viewCart} to="/cart" onClick={onClose}>
          View full cart
        </Link>
      )}
    </section>
  );
}

function CartFlyout() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeFlyout = useCallback(() => setIsOpen(false), []);
  const products = useShopStore((state) => state.products);
  const cartItems = useShopStore((state) => state.cartItems);
  const itemCount = useShopStore(selectCartItemCount);
  const total = useShopStore(selectCartTotal);
  const items = useMemo(
    () => selectCartItemsWithProducts({ products, cartItems }),
    [products, cartItems],
  );

  useCartFlyoutDismiss(isOpen, containerRef, closeFlyout);

  return (
    <div className={styles.container} ref={containerRef}>
      <DesktopCartTrigger
        itemCount={itemCount}
        total={total}
        isOpen={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      />
      <MobileCartTrigger itemCount={itemCount} total={total} />
      {isOpen && (
        <CartFlyoutPanel items={items} itemCount={itemCount} total={total} onClose={closeFlyout} />
      )}
    </div>
  );
}

export { CartFlyout };
