import { useEffect, useRef, useState } from 'react';
import {
  useLocation, useNavigate, useNavigationType, useSearchParams,
} from 'react-router';
import { CategoryFilter } from '../components/CategoryFilter';
import type { CategoryChoice } from '../components/CategoryFilter';
import { ProductList } from '../components/ProductList';
import { ProductSearch } from '../components/ProductSearch';
import { SortButtons } from '../components/SortButtons';
import type { SortOrder } from '../components/SortButtons';
import { useDebounce } from '../hooks/useDebounce';
import { useProducts } from '../hooks/useProducts';
import type { Product } from '../types';
import { formatKsh } from '../utils/formatKsh';

const CATEGORIES: CategoryChoice[] =
  ['All', 'Chargers', 'Covers', 'Audio', 'Storage'];

// one empty list, the same on every render
const NO_PRODUCTS: Product[] = [];

// the address with one key changed; '' or All removes it
function withParam(prev: URLSearchParams, key: string, value: string) {
  const next = new URLSearchParams(prev);
  if (value === '' || value === 'All') next.delete(key);
  else next.set(key, value);
  return next;
}

export function ShopPage() {
  const load = useProducts();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  // the address is user input: accept a known category only
  const category = CATEGORIES.find(
    (c) => c === searchParams.get('category')) ?? 'All';
  const [sort, setSort] = useState<SortOrder>('featured');
  const searchRef = useRef<HTMLInputElement>(null);

  // Ctrl+K (Cmd+K on a Mac) jumps to the search box
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();   // not the browser's own Ctrl+K
        searchRef.current?.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // the box's own text: every key shows at once
  const [query, setQuery] = useState(urlQuery);
  const debouncedQuery = useDebounce(query, 300);

  // any new address that is not the box's own write (Back, Forward,
  // a link, a category): the box follows the address
  const location = useLocation();
  const navigationType = useNavigationType();
  const [lastKey, setLastKey] = useState(location.key);
  if (location.key !== lastKey) {
    setLastKey(location.key);
    const ownWrite =
      navigationType === 'REPLACE' && location.state === 'search-box';
    if (!ownWrite) setQuery(urlQuery);
  }

  // 300 ms after the last key: write the text into the address
  useEffect(() => {
    if (debouncedQuery !== query) return;      // still typing
    if (debouncedQuery === urlQuery) return;   // already there
    setSearchParams((prev) => withParam(prev, 'q', debouncedQuery),
      { replace: true, state: 'search-box' });   // marked as ours
  }, [debouncedQuery, query, urlQuery, setSearchParams]);

  const products = load.data ?? NO_PRODUCTS;   // kept after a failed refetch
  const q = urlQuery.trim().toLowerCase();
  const shown = products.filter((p) =>
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(q)
  );
  const sorted = sort === 'featured'
    ? shown
    : [...shown].sort((a, b) =>
        sort === 'low' ? a.price - b.price : b.price - a.price);
  const stockValue = products.reduce(
    (sum, p) => sum + p.price * p.stock,
    0
  );

  return (
    <>
      <h2>Today in the shop</h2>
      <div className="my-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800">
          <p className="text-2xl font-bold text-brand-700 dark:text-brand-300">
            {products.length}
          </p>
          <p>items</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800">
          <p className="text-2xl font-bold text-brand-700 dark:text-brand-300">
            {formatKsh(stockValue)}
          </p>
          <p>stock value</p>
        </div>
      </div>
      <ProductSearch query={query} onQueryChange={setQuery}
        ref={searchRef} />
      <CategoryFilter
        categories={CATEGORIES}
        selected={category}
        onSelect={(c) => setSearchParams((prev) =>
          // keep what is typed: the box follows this new entry
          withParam(withParam(prev, 'q', query), 'category', c))}
      />
      <SortButtons selected={sort} onSort={setSort} />
      {load.isFetching && !load.isPending && (
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Updating stock...
        </p>
      )}
      {/* a screen of room for the list: the footer stays put */}
      <div className="min-h-screen">
        {load.status === 'pending' && (
          <p role="status" className="py-8 text-center">
            Loading products...
          </p>
        )}
        {load.isError && load.data === undefined && (
          <div role="alert" className="rounded-xl border border-red-700 p-4">
            <p>We could not load the products. Please try again.</p>
            <button type="button"
              onClick={() => load.refetch()}
              className="mt-2 rounded bg-emerald-700 px-3 py-2 text-white
                hover:bg-emerald-800">
              Try again
            </button>
          </div>
        )}
        {load.isError && load.data !== undefined && (
          <p role="alert" className="text-sm text-red-700 dark:text-red-300">
            We could not update the stock. These may be out of date.
          </p>
        )}
        {load.data !== undefined && (
          <ProductList key={`${category}|${q}`} products={sorted}
            onClearFilters={() => navigate('/')} />
        )}
      </div>
    </>
  );
}
