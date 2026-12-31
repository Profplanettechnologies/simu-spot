import { Link } from 'react-router';
import { useProducts } from '../hooks/useProducts';
import { useWishlist } from '../hooks/useWishlist';

export function WishlistPage() {
  const { ids } = useWishlist();
  const load = useProducts();
  const saved = (load.data ?? []).filter((p) => ids.includes(p.id));

  return (
    <section>
      <h2 className="text-xl font-semibold">
        Your wishlist ({ids.length})
      </h2>
      {load.isPending && <p role="status">Loading the products...</p>}
      {load.isError && (
        <p role="alert">We could not load the products.</p>
      )}
      {load.isSuccess && saved.length === 0 && (
        <p>Nothing saved yet. Open a product and press Save.</p>
      )}
      <ul className="mt-3 space-y-2">
        {saved.map((p) => (
          <li key={p.id}>
            <Link to={`/products/${p.id}`} className="underline">
              {p.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
