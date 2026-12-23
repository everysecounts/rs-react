import styles from './ProductCard.module.scss';

interface ProductCardProps {
  title: string;
  number: number;
}

function ProductCard({ title, number }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.image} aria-hidden="true">
        <span>{String(number).padStart(2, '0')}</span>
      </div>
      <div className={styles.content}>
        <h2>{title}</h2>
        <div className={styles.footer}>
          <span>—</span>
          <button type="button" disabled>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

export { ProductCard };
