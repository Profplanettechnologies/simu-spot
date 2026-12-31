import clsx from 'clsx';
import { useWishlist } from '../hooks/useWishlist';

export function SaveButton({ productId }: { productId: number }) {
  const { ids, toggle } = useWishlist();
  const saved = ids.includes(productId);

  return (
    <button type="button" onClick={() => toggle(productId)}
      className={clsx('mt-3 rounded border border-brand-700 px-3 py-2',
        saved
          ? 'bg-brand-700 text-white'
          : 'text-brand-700 dark:text-brand-300')}>
      {saved ? 'Remove from wishlist' : 'Save to wishlist'}
    </button>
  );
}
