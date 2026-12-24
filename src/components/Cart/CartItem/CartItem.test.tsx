import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { products } from '@/store';
import { CartItem } from './CartItem';

const product = products[0];

function renderCartItem(quantity = 2) {
  const onQuantityChange = vi.fn();
  const onRemove = vi.fn();

  render(
    <CartItem
      product={product}
      quantity={quantity}
      onQuantityChange={onQuantityChange}
      onRemove={onRemove}
    />,
  );

  return { onQuantityChange, onRemove };
}

describe('CartItem display', () => {
  it('renders product information and quantity', () => {
    renderCartItem();

    expect(screen.getByRole('heading', { name: product.title })).toBeInTheDocument();
    expect(screen.getByText(product.category)).toBeInTheDocument();
    expect(screen.getByText(`$${product.price.toFixed(2)} / item`)).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText(`$${(product.price * 2).toFixed(2)}`)).toBeInTheDocument();
  });

  it('renders the product image with alternative text', () => {
    renderCartItem();

    expect(screen.getByRole('img', { name: product.imageAlt })).toBeInTheDocument();
  });
});

describe('CartItem quantity controls', () => {
  it('requests an increased quantity', () => {
    const { onQuantityChange } = renderCartItem(2);

    fireEvent.click(screen.getByRole('button', { name: `Increase quantity of ${product.title}` }));

    expect(onQuantityChange).toHaveBeenCalledWith(3);
  });

  it('requests a decreased quantity', () => {
    const { onQuantityChange } = renderCartItem(2);

    fireEvent.click(screen.getByRole('button', { name: `Decrease quantity of ${product.title}` }));

    expect(onQuantityChange).toHaveBeenCalledWith(1);
  });

  it('requests removal of the product', () => {
    const { onRemove } = renderCartItem();

    fireEvent.click(screen.getByRole('button', { name: `Remove ${product.title} from cart` }));

    expect(onRemove).toHaveBeenCalledOnce();
  });
});
