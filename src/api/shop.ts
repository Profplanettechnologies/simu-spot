import type { Order, OrderRequest, Product, Review } from '../types';

// a failed answer becomes an Error with the API's own message
async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body: { error?: string } =
      await response.json().catch(() => ({}));
    throw new Error(body.error ?? `HTTP ${response.status}`);
  }
  return (await response.json()) as T;
}

export async function getProducts(signal: AbortSignal) {
  const response = await fetch('/api/products', { signal });
  return readJson<Product[]>(response);
}

export async function getProduct(id: number, signal: AbortSignal) {
  const response = await fetch(`/api/products/${id}`, { signal });
  if (response.status === 404) return null;   // an answer, not a failure
  return readJson<Product>(response);
}

export async function placeOrder(request: OrderRequest) {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  return readJson<Order>(response);
}

export async function getReviews(
  productId: number, signal: AbortSignal) {
  const response =
    await fetch(`/api/products/${productId}/reviews`, { signal });
  return readJson<Review[]>(response);
}
