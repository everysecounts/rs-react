import styles from './Cart.module.scss';

interface OrderConfirmationModalProps {
  onClose: () => void;
}

function OrderConfirmationModal({ onClose }: OrderConfirmationModalProps) {
  return (
    <div className={styles.modalOverlay}>
      <button
        className={styles.modalBackdrop}
        type="button"
        aria-label="Close order confirmation"
        onClick={onClose}
      />
      <dialog className={styles.modal} open aria-labelledby="order-confirmation-title">
        <div className={styles.modalHeading}>
          <h2 id="order-confirmation-title">Order placed</h2>
          <button
            className={styles.modalClose}
            type="button"
            aria-label="Close order confirmation dialog"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <p>Your order has been successfully placed.</p>
      </dialog>
    </div>
  );
}

export { OrderConfirmationModal };
