import type { Ref } from 'react';

type ProductSearchProps = {
  query: string;
  onQueryChange: (query: string) => void;
  ref?: Ref<HTMLInputElement>;   // React 19: ref is a normal prop
};

export function ProductSearch({
  query,
  onQueryChange,
  ref,
}: ProductSearchProps) {
  return (
    <div className="my-4">
      <label htmlFor="product-search" className="sr-only">
        Search products
      </label>
      <input
        ref={ref}
        id="product-search"
        type="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search, for example charger (Ctrl+K)"
        className="w-full rounded-lg border border-slate-300 px-3 py-2
          dark:border-slate-600 dark:bg-slate-800"
      />
    </div>
  );
}
