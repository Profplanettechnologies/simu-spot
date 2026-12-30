import { createContext, use, type Dispatch } from 'react';
import type { BasketLine } from '../types';
import type { BasketAction } from './basket';

// two contexts: readers of the lines, and senders of actions
export const BasketContext = createContext<BasketLine[] | null>(null);
export const BasketDispatchContext =
  createContext<Dispatch<BasketAction> | null>(null);

export function useBasket() {
  const basket = use(BasketContext);
  if (basket === null) {
    throw new Error('useBasket must be used inside <BasketProvider>');
  }
  return basket;
}

export function useBasketDispatch() {
  const dispatch = use(BasketDispatchContext);
  if (dispatch === null) {
    throw new Error(
      'useBasketDispatch must be used inside <BasketProvider>');
  }
  return dispatch;
}
