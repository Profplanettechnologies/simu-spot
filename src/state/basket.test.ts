import { expect, test } from 'vitest';
import { PRODUCTS } from '../test/products';
import type { BasketLine } from '../types';
import { basketReducer, linesTotal, type BasketAction } from './basket';

test('adding the same product again adds to its line', () => {
  const actions: BasketAction[] = [
    { type: 'added', productId: 1, qty: 2, stock: 8 },
    { type: 'added', productId: 4, qty: 1, stock: 20 },
    { type: 'added', productId: 1, qty: 1, stock: 8 },
    { type: 'decreased', productId: 4 },
  ];
  // fold every action into the basket, starting empty
  const basket = actions.reduce(basketReducer, []);
  expect(basket).toEqual([{ productId: 1, qty: 3 }]);
});

test('never changes the basket it was given', () => {
  const before: BasketLine[] = [{ productId: 4, qty: 1 }];
  const after =
    basketReducer(before, { type: 'increased', productId: 4, stock: 20 });
  expect(after).toEqual([{ productId: 4, qty: 2 }]);
  expect(before).toEqual([{ productId: 4, qty: 1 }]);
});

test('linesTotal skips a product that no longer exists', () => {
  const lines = [{ productId: 1, qty: 2 }, { productId: 99, qty: 4 }];
  expect(linesTotal(lines, PRODUCTS)).toBe(2400);
});
