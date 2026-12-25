import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { products, useShopStore } from '@/store';
import { CartFlyout } from './CartFlyout';

function renderCartFlyout(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <CartFlyout />
    </MemoryRouter>,
  );
}

function openCartFlyout() {
  fireEvent.click(screen.getByRole('button', { name: 'Shopping cart, 0 items, total $0.00' }));
}

beforeEach(() => {
  useShopStore.setState({ cartItems: [] });
});

describe('CartFlyout triggers', () => {
  it('keeps the preview closed initially', () => {
    renderCartFlyout();
    expect(screen.queryByRole('region', { name: 'Cart preview' })).not.toBeInTheDocument();
  });

  it('provides direct navigation to the full cart on mobile', () => {
    renderCartFlyout();
    const mobileLink = screen.getByRole('link', { hidden: true });

    expect(mobileLink).toHaveAttribute('aria-label', 'Open cart, 0 items, total $0.00');
    expect(mobileLink).toHaveAttribute('href', '/cart');
    expect(mobileLink).toHaveTextContent('$0.00');
  });

  it('shows the current item count and total in both responsive triggers', () => {
    useShopStore.getState().addToCart(products[0].id);
    renderCartFlyout();
    const price = `$${products[0].price.toFixed(2)}`;

    expect(
      screen.getByRole('button', {
        name: `Shopping cart, 1 items, total ${price}`,
      }),
    ).toHaveTextContent(price);
    const mobileLink = screen.getByRole('link', { hidden: true });
    expect(mobileLink).toHaveAttribute('aria-label', `Open cart, 1 items, total ${price}`);
    expect(mobileLink).toHaveTextContent(price);
  });
});

describe('CartFlyout preview content', () => {
  it('shows item count, line price, quantity, and total', () => {
    useShopStore.getState().addToCart(products[0].id);
    useShopStore.getState().addToCart(products[0].id);
    renderCartFlyout();
    fireEvent.click(
      screen.getByRole('button', {
        name: `Shopping cart, 2 items, total $${(products[0].price * 2).toFixed(2)}`,
      }),
    );

    const preview = screen.getByRole('region', { name: 'Cart preview' });
    expect(within(preview).getByText(products[0].title)).toBeInTheDocument();
    expect(within(preview).getByText('Quantity: 2')).toBeInTheDocument();
    expect(within(preview).getAllByText(`$${(products[0].price * 2).toFixed(2)}`)).toHaveLength(2);
    expect(within(preview).getByText('2 items')).toBeInTheDocument();
  });

  it('shows an empty state', () => {
    renderCartFlyout();
    openCartFlyout();
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  });

  it('hides the full cart link when already on the cart page', () => {
    renderCartFlyout('/cart');
    openCartFlyout();

    expect(screen.getByRole('region', { name: 'Cart preview' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'View full cart' })).not.toBeInTheDocument();
  });
});

describe('CartFlyout dismissal and navigation', () => {
  it('closes on Escape', () => {
    renderCartFlyout();
    openCartFlyout();
    fireEvent.keyDown(document, { key: 'Escape' });

    expect(screen.queryByRole('region', { name: 'Cart preview' })).not.toBeInTheDocument();
  });

  it('closes on outside pointer interaction', () => {
    renderCartFlyout();
    openCartFlyout();
    fireEvent.pointerDown(document.body);

    expect(screen.queryByRole('region', { name: 'Cart preview' })).not.toBeInTheDocument();
  });

  it('shows the full cart link on other pages and closes on navigation', () => {
    renderCartFlyout('/');
    openCartFlyout();
    const fullCartLink = screen.getByRole('link', { name: 'View full cart' });

    expect(fullCartLink).toHaveAttribute('href', '/cart');
    fireEvent.click(fullCartLink);
    expect(screen.queryByRole('region', { name: 'Cart preview' })).not.toBeInTheDocument();
  });
});
