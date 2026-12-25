import { useShopStore } from '@/store';
import { ProductCard } from '@/components/ProductCard';
import styles from './ProductList.module.scss';

function ProductList() {
  const products = useShopStore((state) => state.products);
  const cartItems = useShopStore((state) => state.cartItems);
  const addToCart = useShopStore((state) => state.addToCart);
  const updateQuantity = useShopStore((state) => state.updateQuantity);

  if (products.length === 0) {
    return <p className={styles.empty}>No products available.</p>;
  }

  return (
    <div className={styles.grid} aria-label="Product list">
      {products.map((product) => {
        const cartItem = cartItems.find((item) => item.productId === product.id);

        return (
          <ProductCard
            key={product.id}
            product={product}
            quantity={cartItem?.quantity ?? 0}
            onAddToCart={addToCart}
            onQuantityChange={updateQuantity}
          />
        );
      })}
    </div>
  );
}

export { ProductList };
