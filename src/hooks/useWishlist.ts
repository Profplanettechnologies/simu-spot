import { useLocalStorage } from './useLocalStorage';

// the ids of saved products, kept in this browser
export function useWishlist() {
  const [ids, setIds] =
    useLocalStorage<number[]>('simu-spot-wishlist', []);

  function toggle(id: number) {
    setIds((saved) => saved.includes(id)
      ? saved.filter((x) => x !== id)
      : [...saved, id]);
  }

  return { ids, toggle };
}
