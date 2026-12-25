import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { products, useShopStore } from '@/store';
import { Cart } from './Cart';

const firstProduct = products[0];
const secondProduct = products[1];

function renderCart() {
  return render(
    <MemoryRouter>
      <Cart />
    </MemoryRouter>,
  );
}

function resetCart() {
  useShopStore.setState({ cartItems: [] });
}

beforeEach(resetCart);

describe('Cart empty state', () => {
  it('shows an empty message and a link to continue shopping', () => {
    renderCart();

    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Continue shopping' })).toHaveAttribute('href', '/');
  });
});

describe('Cart contents and summary', () => {
  it('renders products and their quantities', () => {
    useShopStore.setState({
      cartItems: [
        { productId: firstProduct.id, quantity: 2 },
        { productId: secondProduct.id, quantity: 1 },
      ],
    });
    renderCart();

    expect(screen.getByRole('heading', { name: firstProduct.title })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: secondProduct.title })).toBeInTheDocument();
    expect(screen.getByText('3', { selector: 'strong' })).toBeInTheDocument();
  });

  it('calculates the total price of all cart positions', () => {
    useShopStore.setState({
      cartItems: [
        { productId: firstProduct.id, quantity: 2 },
        { productId: secondProduct.id, quantity: 1 },
      ],
    });
    renderCart();
    const expectedTotal = firstProduct.price * 2 + secondProduct.price;

    expect(screen.getByText(`$${expectedTotal.toFixed(2)}`)).toBeInTheDocument();
  });
});

describe('Cart interactions', () => {
  it('updates the quantity and summary after increasing an item', () => {
    useShopStore.setState({ cartItems: [{ productId: firstProduct.id, quantity: 1 }] });
    renderCart();

    fireEvent.click(
      screen.getByRole('button', { name: `Increase quantity of ${firstProduct.title}` }),
    );

    expect(useShopStore.getState().cartItems[0].quantity).toBe(2);
    expect(screen.getByText('2', { selector: 'strong' })).toBeInTheDocument();
    const item = within(screen.getByRole('article'));
    const summary = within(screen.getByRole('complementary', { name: 'Cart summary' }));
    const expectedPrice = `$${(firstProduct.price * 2).toFixed(2)}`;

    expect(item.getByText(expectedPrice)).toBeInTheDocument();
    expect(summary.getByText(expectedPrice)).toBeInTheDocument();
  });

  it('removes an item when its remove button is clicked', () => {
    useShopStore.setState({ cartItems: [{ productId: firstProduct.id, quantity: 1 }] });
    renderCart();

    fireEvent.click(screen.getByRole('button', { name: `Remove ${firstProduct.title} from cart` }));

    expect(useShopStore.getState().cartItems).toEqual([]);
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  });

  it('removes an item when its quantity is decreased to zero', () => {
    useShopStore.setState({ cartItems: [{ productId: firstProduct.id, quantity: 1 }] });
    renderCart();

    fireEvent.click(
      screen.getByRole('button', { name: `Decrease quantity of ${firstProduct.title}` }),
    );

    expect(useShopStore.getState().cartItems).toEqual([]);
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  });
});

describe('Cart order confirmation', () => {
  it('opens the order confirmation modal after placing an order', () => {
    useShopStore.setState({ cartItems: [{ productId: firstProduct.id, quantity: 1 }] });
    renderCart();

    fireEvent.click(screen.getByRole('button', { name: 'Place order' }));

    expect(screen.getByRole('dialog', { name: 'Order placed' })).toBeInTheDocument();
    expect(screen.getByText('Your order has been successfully placed.')).toBeInTheDocument();
  });

  it('closes the order confirmation when the close button is clicked', () => {
    useShopStore.setState({ cartItems: [{ productId: firstProduct.id, quantity: 1 }] });
    renderCart();
    fireEvent.click(screen.getByRole('button', { name: 'Place order' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close order confirmation dialog' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes the order confirmation when the backdrop is clicked', () => {
    useShopStore.setState({ cartItems: [{ productId: firstProduct.id, quantity: 1 }] });
    renderCart();
    fireEvent.click(screen.getByRole('button', { name: 'Place order' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close order confirmation' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
