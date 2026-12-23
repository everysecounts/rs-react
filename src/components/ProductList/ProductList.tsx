import { useShopStore } from '@/store';
import { ProductCard } from '@/components/ProductCard';
import styles from './ProductList.module.scss';

function ProductList() {
  const products = useShopStore((state) => state.products);
  const addToCart = useShopStore((state) => state.addToCart);

  if (products.length === 0) {
    return <p className={styles.empty}>No products available.</p>;
  }

  return (
    <div className={styles.grid} aria-label="Product list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
      ))}
    </div>
  );
}

export { ProductList };
