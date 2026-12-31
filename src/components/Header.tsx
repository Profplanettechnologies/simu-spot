import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router';
import { DEMO_API } from '../demo';
import { itemCount } from '../state/basket';
import { useBasket } from '../state/basketContext';
import { ThemeSwitch } from './ThemeSwitch';

// NavLink tells the function whether its page is showing
function tabClass({ isActive }: { isActive: boolean }) {
  return isActive ? 'font-semibold underline' : 'hover:underline';
}

export function Header() {
  const basket = useBasket();
  const count = itemCount(basket);
  const countRef = useRef<HTMLSpanElement>(null);
  // the count after the last change: starts as today's count
  const lastCount = useRef(count);

  useEffect(() => {
    const quiet =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (count > lastCount.current && !quiet) {
      countRef.current?.animate(
        [{ scale: 1 }, { scale: 1.4 }, { scale: 1 }],
        { duration: 400 });
    }
    lastCount.current = count;   // remember for the next change
  }, [count]);

  return (
    <header className="bg-brand-800 px-4 py-4 text-white">
      {DEMO_API && (
        <p className="-mx-4 -mt-4 mb-3 bg-amber-100 px-4 py-1 text-sm
          text-amber-950">
          Demo shop: no real orders or payments. Stock resets when
          you reload.
        </p>
      )}
      <h1 className="font-display text-3xl font-bold">Simu Spot</h1>
      <p>Phone accessories, Luthuli Avenue</p>
      <nav aria-label="Main" className="mt-3 flex gap-4">
        <NavLink to="/" className={tabClass}>Shop</NavLink>
        <NavLink to="/wishlist" className={tabClass}>Wishlist</NavLink>
        <NavLink to="/basket" className={tabClass}>
          Basket{' '}
          <span ref={countRef} className="inline-block">({count})</span>
        </NavLink>
      </nav>
      <ThemeSwitch />
      {/* read out by screen readers when the count changes */}
      <p aria-live="polite" className="sr-only">
        {`${count} ${count === 1 ? 'item' : 'items'} in your basket`}
      </p>
    </header>
  );
}
