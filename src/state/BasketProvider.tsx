import { useEffect, useReducer, type ReactNode } from 'react';
import {
  BASKET_KEY, basketReducer, itemCount, loadBasket,
} from './basket';
import { BasketContext, BasketDispatchContext } from './basketContext';

export function BasketProvider({ children }: { children: ReactNode }) {
  const [basket, dispatch] =
    useReducer(basketReducer, [], loadBasket);

  useEffect(() => {
    try {
      localStorage.setItem(BASKET_KEY, JSON.stringify(basket));
    } catch {
      // storage full or blocked: keep working without saving
    }
  }, [basket]);

  // the tab title, on every page
  const count = itemCount(basket);
  useEffect(() => {
    document.title = count > 0 ? `Simu Spot (${count})` : 'Simu Spot';
  }, [count]);

  return (
    <BasketDispatchContext value={dispatch}>
      <BasketContext value={basket}>
        {children}
      </BasketContext>
    </BasketDispatchContext>
  );
}
