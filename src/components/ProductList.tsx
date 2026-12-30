import { useState } from 'react';
import type { Product } from '../types';
import { ProductCard } from './ProductCard';

const PAGE_SIZE = 24;

type ProductListProps = {
  products: Product[];
  onClearFilters: () => void;
};

export function ProductList({ products, onClearFilters }: ProductListProps) {
  // cards to draw; a new key from ShopPage resets it
  const [limit, setLimit] = useState(PAGE_SIZE);

  if (products.length === 0) {
    return (
      <p className="py-10 text-center text-slate-500">
        No products match.{' '}
        <button type="button" onClick={onClearFilters} className="underline">
          Clear search and category
        </button>
      </p>
    );
  }
  const shown = products.slice(0, limit);
  const left = products.length - shown.length;
  return (
    <>
      <p role="status" className="my-2 text-sm">
        Showing {shown.length} of {products.length}
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {left > 0 && (
        <button type="button"
          onClick={() => setLimit((n) => n + PAGE_SIZE)}
          className="mt-4 rounded bg-emerald-700 px-3 py-2 text-white
            hover:bg-emerald-800">
          Show {Math.min(left, PAGE_SIZE)} more
        </button>
      )}
    </>
  );
}
