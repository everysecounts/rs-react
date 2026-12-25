import type { Product } from '@/types';
import styles from './ProductCard.module.scss';

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAddToCart: (productId: Product['id']) => void;
  onQuantityChange: (productId: Product['id'], quantity: number) => void;
}

function ProductCard({ product, quantity, onAddToCart, onQuantityChange }: ProductCardProps) {
  const isInCart = quantity > 0;

  return (
    <article className={styles.card}>
      <div className={styles.image}>
        <img src={`${import.meta.env.BASE_URL}${product.image}`} alt={product.imageAlt} />
      </div>
      <div className={styles.content}>
        <p className={styles.category}>{product.category}</p>
        <h2>{product.title}</h2>
        <p className={styles.description}>{product.description}</p>
        <div className={styles.footer}>
          <span className={styles.price}>${product.price.toFixed(2)}</span>
          {isInCart ? (
            <div className={styles.quantity} aria-label={`Quantity of ${product.title}`}>
              <button
                type="button"
                aria-label={`Decrease quantity of ${product.title}`}
                onClick={() => onQuantityChange(product.id, quantity - 1)}
              >
                −
              </button>
              <span aria-live="polite">{quantity}</span>
              <button
                type="button"
                aria-label={`Increase quantity of ${product.title}`}
                onClick={() => onQuantityChange(product.id, quantity + 1)}
              >
                +
              </button>
            </div>
          ) : (
            <button
              className={styles.addButton}
              type="button"
              onClick={() => onAddToCart(product.id)}
            >
              Add to cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export { ProductCard };
