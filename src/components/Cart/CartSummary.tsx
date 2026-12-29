import styles from './Cart.module.scss';

interface CartSummaryProps {
  itemCount: number;
  total: number;
  onPlaceOrder: () => void;
}

function CartSummary({ itemCount, total, onPlaceOrder }: CartSummaryProps) {
  return (
    <aside className={styles.summary} aria-label="Cart summary">
      <div className={styles.summaryRow}>
        <span>Items</span>
        <strong>{itemCount}</strong>
      </div>
      <div className={styles.summaryTotal}>
        <span>Total</span>
        <strong>${total.toFixed(2)}</strong>
      </div>
      <button className={styles.checkout} type="button" onClick={onPlaceOrder}>
        Place order
      </button>
    </aside>
  );
}

export { CartSummary };
