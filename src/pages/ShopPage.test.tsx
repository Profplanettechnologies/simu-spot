import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { PRODUCTS } from '../test/products';
import { makeQueryClient, renderWithProviders } from '../test/render';
import { ShopPage } from './ShopPage';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

// the products are already in the cache: no request at all
function renderShop() {
  const client = makeQueryClient();
  client.setQueryData(['products'], PRODUCTS);
  renderWithProviders(<ShopPage />, '/', client);
}

test('search waits 300 ms after the last change', () => {
  renderShop();
  fireEvent.change(screen.getByLabelText('Search products'),
    { target: { value: 'card' } });
  expect(screen.getByRole('status'))
    .toHaveTextContent('Showing 3 of 3');

  act(() => vi.advanceTimersByTime(299));
  expect(screen.getByRole('status'))
    .toHaveTextContent('Showing 3 of 3');

  act(() => vi.advanceTimersByTime(1));
  expect(screen.getByRole('status'))
    .toHaveTextContent('Showing 1 of 1');
});

test('"Added" turns back into "Add to basket" after 1.5 s', () => {
  renderShop();
  const [button] =
    screen.getAllByRole('button', { name: 'Add to basket' });
  fireEvent.click(button);
  expect(button).toHaveTextContent('Added');

  act(() => vi.advanceTimersByTime(1500));
  expect(button).toHaveTextContent('Add to basket');
});
