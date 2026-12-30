import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';
import { BASKET_KEY } from './state/basket';
import { axeProblems } from './test/axe';
import { PRODUCTS } from './test/products';
import { makeQueryClient, renderWithProviders } from './test/render';

// the whole app at an address, with products already cached
function renderAppAt(route: string) {
  localStorage.setItem(BASKET_KEY, '[{"productId":1,"qty":2}]');
  const client = makeQueryClient();
  client.setQueryData(['products'], PRODUCTS);
  return renderWithProviders(<App />, route, client);
}

test('the shop has no axe problems', async () => {
  const { container } = renderAppAt('/');
  await screen.findByText('Showing 3 of 3');
  expect(await axeProblems(container)).toEqual([]);
});
