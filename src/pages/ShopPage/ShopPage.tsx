import { ProductList } from '@/components/ProductList';
import styles from './ShopPage.module.scss';

function ShopPage() {
  return (
    <section className={styles.page} aria-labelledby="shop-title">
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>CURATED FOR EVERYDAY</p>
          <h1 id="shop-title">Products</h1>
        </div>
      </div>
      <ProductList />
    </section>
  );
}

export { ShopPage };
