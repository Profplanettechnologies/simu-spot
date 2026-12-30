import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useBasket, useBasketDispatch } from '../state/basketContext';
import type { Product } from '../types';
import { formatKsh } from '../utils/formatKsh';
import { imageAt } from '../utils/imageAt';
import { Badge } from './Badge';

type ProductCardProps = { product: Product };

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useBasketDispatch();
  const { name, category, price, oldPrice, stock, imageUrl } =
    product;
  const lowStock = stock > 0 && stock <= 5;
  const [added, setAdded] = useState(false);
  // the timer's id: needed later to clear it, never shown
  const timerRef = useRef<number | undefined>(undefined);

  function handleAdd() {
    dispatch({
      type: 'added', productId: product.id, qty: 1, stock: product.stock,
    });
    setAdded(true);
    clearTimeout(timerRef.current);   // a second click starts again
    timerRef.current = window.setTimeout(() => setAdded(false), 1500);
  }

  // leaving the page: stop a timer that is still waiting
  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <article
      className="rounded-xl border border-slate-200 bg-white p-4
        shadow-sm hover:shadow-md dark:border-slate-700
        dark:bg-slate-800"
    >
      <img
        src={imageAt(imageUrl, 360)}
        srcSet={`${imageAt(imageUrl, 360)} 360w,
          ${imageAt(imageUrl, 720)} 720w`}
        // how wide the card is: 1, 2 or 3 grid columns
        sizes="(min-width: 1024px) 330px, (min-width: 640px) 50vw, 100vw"
        width={360} height={360}   // the shape: room kept for it
        loading="lazy"             // fetched as it nears the screen
        alt=""                     // the name is right below
        className="w-full rounded-lg object-cover"
      />
      <div className="mt-3 flex items-center justify-between gap-2">
        <h3 className="font-semibold">
          <Link to={`/products/${product.id}`}
            className="hover:underline">
            {name}
          </Link>
        </h3>
        {stock === 0 && <Badge tone="danger">Sold out</Badge>}
        {oldPrice !== undefined && (
          <Badge tone="warning">Offer</Badge>
        )}
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {category}
      </p>
      <p className="mt-1 text-lg font-bold text-brand-700
        dark:text-brand-300">
        {formatKsh(price)}{' '}
        {oldPrice ? (
          <s className="text-sm font-normal text-slate-500
            dark:text-slate-400">
            {formatKsh(oldPrice)}
          </s>
        ) : null}
      </p>
      <p className="text-sm">
        {lowStock ? `Only ${stock} left` : `${stock} in stock`}
      </p>
      <AddButton product={product} added={added} onAdd={handleAdd} />
    </article>
  );
}

type AddButtonProps = {
  product: Product;
  added: boolean;
  onAdd: () => void;
};

// reads the basket, so only this button renders when it changes
function AddButton({ product, added, onAdd }: AddButtonProps) {
  const basket = useBasket();
  const inBasket =
    basket.find((l) => l.productId === product.id)?.qty ?? 0;
  const full = product.stock > 0 && inBasket >= product.stock;
  let label = added ? 'Added' : 'Add to basket';
  if (full) label = `All ${product.stock} in basket`;
  return (
    <button type="button" onClick={onAdd}
      disabled={product.stock === 0 || full}
      className="rounded bg-emerald-700 px-3 py-2 text-white
        hover:bg-emerald-800 disabled:opacity-50">
      {label}
    </button>
  );
}
