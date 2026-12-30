import type { BasketLine, Product } from '../types';

// what can happen to the basket, one kind per member
export type BasketAction =
  | { type: 'added'; productId: number; qty: number; stock: number }
  | { type: 'increased'; productId: number; stock: number }
  | { type: 'decreased'; productId: number }
  | { type: 'removed'; productId: number }
  | { type: 'cleared' };

// pure: a new array; lines that reach 0 are dropped
function changeQty(lines: BasketLine[], id: number, by: number) {
  return lines
    .map((l) => (l.productId === id ? { ...l, qty: l.qty + by } : l))
    .filter((l) => l.qty > 0);
}

export function basketReducer(
  basket: BasketLine[],
  action: BasketAction,
): BasketLine[] {
  switch (action.type) {
    case 'added': {
      const { productId, qty, stock } = action;
      const now =
        basket.find((l) => l.productId === productId)?.qty ?? 0;
      const add = Math.min(qty, stock - now);   // never past stock
      if (add <= 0) return basket;              // nothing changes
      if (now > 0) return changeQty(basket, productId, add);
      return [...basket, { productId, qty: add }];
    }
    case 'increased': {
      const line = basket.find((l) => l.productId === action.productId);
      if (!line || line.qty >= action.stock) return basket;   // at stock
      return changeQty(basket, action.productId, 1);
    }
    case 'decreased':
      return changeQty(basket, action.productId, -1);
    case 'removed':
      return basket.filter((l) => l.productId !== action.productId);
    case 'cleared':
      return [];
    default: {
      const unreachable: never = action;
      const text = JSON.stringify(unreachable);
      throw new Error(`Unhandled action: ${text}`);
    }
  }
}

// a list of lines, each with a whole-number id and a qty above 0
export function isBasket(data: unknown): data is BasketLine[] {
  return Array.isArray(data) && data.every((l: unknown) => {
    if (typeof l !== 'object' || l === null) return false;
    const { productId, qty } = l as BasketLine;
    return Number.isInteger(productId)
      && Number.isInteger(qty) && qty > 0;
  });
}

export const BASKET_KEY = 'simu-spot-basket';

// not the reducer: runs once, before the first render
export function loadBasket(fallback: BasketLine[]): BasketLine[] {
  try {
    const saved = localStorage.getItem(BASKET_KEY);
    if (saved === null) return fallback;
    const data: unknown = JSON.parse(saved);
    // storage is user input: accept a real basket only
    return isBasket(data) ? data : fallback;
  } catch {
    return fallback;   // bad JSON or blocked storage
  }
}

export function itemCount(lines: BasketLine[]) {
  return lines.reduce((sum, l) => sum + l.qty, 0);
}

export function linesTotal(lines: BasketLine[], products: Product[]) {
  return lines.reduce((sum, l) => {
    const product = products.find((p) => p.id === l.productId);
    return product ? sum + product.price * l.qty : sum;
  }, 0);
}
