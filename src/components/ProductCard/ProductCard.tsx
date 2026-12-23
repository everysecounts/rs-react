import type { Product } from '@/types';
import styles from './ProductCard.module.scss';

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: Product['id']) => void;
}

function ProductCard({ product, onAddToCart }: ProductCardProps) {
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
          <button type="button" onClick={() => onAddToCart(product.id)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

export { ProductCard };
