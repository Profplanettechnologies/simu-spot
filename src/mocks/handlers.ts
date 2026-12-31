import { delay, http, HttpResponse } from 'msw';
import { checkoutSchema } from '../schemas/checkout';
import { REVIEWS } from './reviews';
import type { Order, OrderRequest, Product } from '../types';

// the pretend server's shelf, filled from products.json once
let shelf: Product[] = [];
let nextOrder = 1001;

async function loadShelf() {
  if (shelf.length === 0) {
    // under the base path, like every file from public/
    const response =
      await fetch(`${import.meta.env.BASE_URL}products.json`);
    shelf = await response.json();
  }
  return shelf;
}

export const handlers = [
  http.get('/api/products', async () => {
    const products = await loadShelf();
    await delay(500);
    return HttpResponse.json(products);
  }),

  http.get('/api/products/:id', async ({ params }) => {
    const products = await loadShelf();
    await delay(500);
    const product = products.find((p) => p.id === Number(params.id));
    if (!product) {
      return HttpResponse.json(
        { error: 'No such product.' }, { status: 404 });
    }
    return HttpResponse.json(product);
  }),

  http.get('/api/products/:id/reviews', async ({ params }) => {
    await delay(300);
    const reviews = REVIEWS
      .filter((r) => r.productId === Number(params.id))
      .sort((a, b) => b.date.localeCompare(a.date));
    return HttpResponse.json(reviews);
  }),

  http.post('/api/orders', async ({ request }) => {
    const { customer, lines } = (await request.json()) as OrderRequest;
    const products = await loadShelf();
    await delay(800);
    // the form's own rules: a server never trusts the browser
    const checked = checkoutSchema.safeParse(customer);
    if (!checked.success) {
      const details = checked.error.issues.map((issue) => ({
        field: issue.path.join('.'), message: issue.message,
      }));
      return HttpResponse.json(
        { error: 'Check your details.', details }, { status: 400 });
    }
    // the server checks the stock and works out the price itself
    const items: string[] = [];
    let total = 0;
    for (const { productId, qty } of lines) {
      const product = products.find((p) => p.id === productId);
      if (!product || product.stock < qty) {
        const name = product?.name ?? `product ${productId}`;
        return HttpResponse.json(
          { error: `Sorry, only ${product?.stock ?? 0} left: ${name}.` },
          { status: 409 });
      }
      items.push(`${product.name} x ${qty}`);
      total += product.price * qty;
    }
    // every line is in stock: take it off the shelf
    for (const { productId, qty } of lines) {
      const product = products.find((p) => p.id === productId);
      if (product) product.stock -= qty;
    }
    const order: Order = { id: `SS-${nextOrder}`, customer: checked.data, items, total };
    nextOrder += 1;
    return HttpResponse.json(order, { status: 201 });
  }),
];
