import { Cart } from '@/components/Cart';
import styles from './CartPage.module.scss';

function CartPage() {
  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>YOUR SELECTION</p>
      <h1>Shopping cart</h1>
      <Cart />
    </section>
  );
}

export { CartPage };
