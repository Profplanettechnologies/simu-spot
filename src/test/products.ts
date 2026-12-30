import type { Product } from '../types';

// three products from public/products.json, for every test
export const PRODUCTS: Product[] = [
  { id: 1, name: '20W fast charger', category: 'Chargers',
    price: 1200, stock: 8, imageUrl: '/charger.png' },
  { id: 2, name: 'Silicone phone cover', category: 'Covers',
    price: 450, stock: 0, oldPrice: 600, imageUrl: '/cover.png' },
  { id: 4, name: '64GB memory card', category: 'Storage',
    price: 950, stock: 20, imageUrl: '/card.png' },
];
