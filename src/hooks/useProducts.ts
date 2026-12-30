import { useQuery } from '@tanstack/react-query';
import { getProduct, getProducts } from '../api/shop';

// every caller shares one cached list
export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: ({ signal }) => getProducts(signal),
    staleTime: 30_000,   // fresh for 30 s: no refetch
  });
}

// one product, cached under its own id
export function useProduct(id: number) {
  return useQuery({
    queryKey: ['products', id],
    queryFn: ({ signal }) => getProduct(id, signal),
    staleTime: 30_000,
  });
}
