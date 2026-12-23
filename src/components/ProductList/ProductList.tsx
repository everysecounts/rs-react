import { ProductCard } from '@/components/ProductCard';
import styles from './ProductList.module.scss';

function ProductList() {
  const products: string[] = [];

  if (products.length === 0) {
    return <p className={styles.empty}>No products available.</p>;
  }

  return (
    <div className={styles.grid} aria-label="Product list">
      {products.map((title, index) => (
        <ProductCard key={title} title={title} number={index + 1} />
      ))}
    </div>
  );
}

export { ProductList };
