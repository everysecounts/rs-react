import type { Product } from '@/types';
import styles from './CartItem.module.scss';

interface CartItemProps {
  product: Product;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
}

interface QuantityControlProps {
  productTitle: string;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
}

function QuantityControl({ productTitle, quantity, onQuantityChange }: QuantityControlProps) {
  return (
    <fieldset className={styles.quantity} aria-label={`Quantity of ${productTitle}`}>
      <button
        type="button"
        aria-label={`Decrease quantity of ${productTitle}`}
        onClick={() => onQuantityChange(quantity - 1)}
      >
        −
      </button>
      <span aria-live="polite">{quantity}</span>
      <button
        type="button"
        aria-label={`Increase quantity of ${productTitle}`}
        onClick={() => onQuantityChange(quantity + 1)}
      >
        +
      </button>
    </fieldset>
  );
}

function CartItem({ product, quantity, onQuantityChange, onRemove }: CartItemProps) {
  const itemTotal = product.price * quantity;

  return (
    <article className={styles.item}>
      <div className={styles.image}>
        <img
          src={`${import.meta.env.BASE_URL}${product.image}`}
          alt={product.imageAlt}
          loading="lazy"
        />
      </div>

      <div className={styles.details}>
        <div className={styles.description}>
          <p className={styles.category}>{product.category}</p>
          <h2 className={styles.title}>{product.title}</h2>
          <p className={styles.unitPrice}>${product.price.toFixed(2)} / item</p>
        </div>

        <div className={styles.controls}>
          <QuantityControl
            productTitle={product.title}
            quantity={quantity}
            onQuantityChange={onQuantityChange}
          />

          <strong className={styles.total}>${itemTotal.toFixed(2)}</strong>

          <button
            className={styles.remove}
            type="button"
            aria-label={`Remove ${product.title} from cart`}
            onClick={onRemove}
          >
            Remove
          </button>
        </div>
      </div>
    </article>
  );
}

export { CartItem };
