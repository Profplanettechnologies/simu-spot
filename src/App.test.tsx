import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App';
import { PRODUCTS } from './test/products';
import { renderWithProviders } from './test/render';

afterEach(() => {
  vi.restoreAllMocks();   // the real fetch again
});

test('shows loading, then the products', async () => {
  vi.spyOn(globalThis, 'fetch')
    .mockResolvedValue(Response.json(PRODUCTS));
  renderWithProviders(<App />);

  expect(screen.getByRole('status'))
    .toHaveTextContent('Loading products...');
  expect(await screen.findByRole('link', { name: '20W fast charger' }))
    .toBeInTheDocument();
  expect(screen.getByRole('status'))
    .toHaveTextContent('Showing 3 of 3');
  expect(fetch).toHaveBeenCalledWith('/api/products', expect.anything());
});

test('shows an error, and Try again loads them', async () => {
  const user = userEvent.setup();
  vi.spyOn(globalThis, 'fetch')
    .mockResolvedValueOnce(new Response('', { status: 500 }))
    .mockResolvedValueOnce(Response.json(PRODUCTS));
  renderWithProviders(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'We could not load the products. Please try again.');
  await user.click(screen.getByRole('button', { name: 'Try again' }));

  expect(await screen.findByText('Showing 3 of 3')).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});
