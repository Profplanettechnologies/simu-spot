import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { PRODUCTS } from '../test/products';
import { renderWithProviders } from '../test/render';
import { Header } from './Header';
import { ProductCard } from './ProductCard';

const [charger, cover] = PRODUCTS;

test('shows the name, price and stock', () => {
  renderWithProviders(<ProductCard product={charger} />);
  expect(screen.getByRole('link', { name: '20W fast charger' }))
    .toHaveAttribute('href', '/products/1');
  expect(screen.getByText('KSh 1,200')).toBeInTheDocument();
  expect(screen.getByText('8 in stock')).toBeInTheDocument();
});

test('a sold-out product cannot be added', () => {
  renderWithProviders(<ProductCard product={cover} />);
  expect(screen.getByText('Sold out')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Add to basket' }))
    .toBeDisabled();
});

test('adding raises the count in the header', async () => {
  const user = userEvent.setup();
  renderWithProviders(<><Header /><ProductCard product={charger} /></>);
  expect(screen.getByRole('link', { name: 'Basket (0)' }))
    .toBeInTheDocument();

  await user.click(
    screen.getByRole('button', { name: 'Add to basket' }));

  expect(screen.getByRole('link', { name: 'Basket (1)' }))
    .toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Added' }))
    .toBeInTheDocument();
});
