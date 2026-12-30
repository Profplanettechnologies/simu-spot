import { useEffect, useRef, useState } from 'react';
import type { Product } from '../types';
import { formatKsh } from '../utils/formatKsh';
import { imageAt } from '../utils/imageAt';

const STEP = 'rounded bg-slate-100 px-3 py-1 disabled:opacity-50 '
  + 'dark:bg-slate-700';

type ProductDetailsProps = {
  product: Product;
  inBasket: number;
  onAdd: (qty: number) => void;
};

export function ProductDetails({
  product,
  inBasket,
  onAdd,
}: ProductDetailsProps) {
  const [qty, setQty] = useState(1);
  const { name, price, stock, imageUrl } = product;
  const headingRef = useRef<HTMLHeadingElement>(null);

  // loaded after Layout focused main: carry focus on to the name
  useEffect(() => {
    if (document.activeElement?.id === 'main') {
      headingRef.current?.focus();
    }
  }, []);

  // how many more may be added; never below 0
  const left = Math.max(0, stock - inBasket);

  return (
    <section className="rounded-xl border bg-white p-4
      shadow-sm dark:bg-slate-800">
      <img src={imageAt(imageUrl, 160)}
        srcSet={`${imageAt(imageUrl, 320)} 2x`}  // sharp screens
        width={160} height={160} alt={name}
        className="rounded-lg" />
      <h2 ref={headingRef} tabIndex={-1}
        className="text-lg font-semibold">{name}</h2>
      <p>{qty} x {formatKsh(price)} = {formatKsh(price * qty)}</p>
      {inBasket > 0 && (
        <p className="text-sm">
          {inBasket} in your basket, {left} more available.
        </p>
      )}
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" aria-label="- One less"
          disabled={qty === 1}
          onClick={() => setQty((q) => q - 1)} className={STEP}>
          -
        </button>
        <button type="button" aria-label="+ One more"
          disabled={qty >= left}
          onClick={() => setQty((q) => q + 1)} className={STEP}>
          +
        </button>
        <button type="button" disabled={qty > left}
          onClick={() => onAdd(qty)}
          className="rounded bg-emerald-700 px-3 py-2 text-white
            hover:bg-emerald-800 disabled:opacity-50">
          Add {qty} to basket
        </button>
      </div>
    </section>
  );
}
