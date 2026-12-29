import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { products } from '@/store';
import { ProductCard } from './ProductCard';

const product = products[0];

function renderProductCard(quantity = 0) {
  const onAddToCart = vi.fn();
  const onQuantityChange = vi.fn();

  render(
    <ProductCard
      product={product}
      quantity={quantity}
      onAddToCart={onAddToCart}
      onQuantityChange={onQuantityChange}
    />,
  );

  return { onAddToCart, onQuantityChange };
}

describe('ProductCard cart controls', () => {
  it('shows Add to cart when the product is not in the cart', () => {
    const { onAddToCart } = renderProductCard();

    fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }));

    expect(onAddToCart).toHaveBeenCalledWith(product.id);
  });

  it('shows quantity controls when the product is already in the cart', () => {
    const { onQuantityChange } = renderProductCard(2);

    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Add to cart' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: `Increase quantity of ${product.title}` }));
    expect(onQuantityChange).toHaveBeenCalledWith(product.id, 3);
  });

  it('requests a quantity decrease to zero', () => {
    const { onQuantityChange } = renderProductCard(1);

    fireEvent.click(screen.getByRole('button', { name: `Decrease quantity of ${product.title}` }));

    expect(onQuantityChange).toHaveBeenCalledWith(product.id, 0);
  });
});
