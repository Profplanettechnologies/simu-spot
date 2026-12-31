import type { Checkout } from './schemas/checkout';

// Area and Checkout now come from the checkout schema
export type { Area, Checkout } from './schemas/checkout';

export type Category = 'Chargers' | 'Covers' | 'Audio' | 'Storage';

export type Product = {
  id: number;
  name: string;
  category: Category;
  price: number;
  stock: number;
  oldPrice?: number;
  imageUrl: string;
};

export type BasketLine = { productId: number; qty: number };

// a receipt: copies, frozen as they were when the order was placed
export type Order = {
  id: string;
  customer: Checkout;
  items: string[];
  total: number;
};

export type OrderRequest = { customer: Checkout; lines: BasketLine[] };

// date is ISO text, such as '2026-10-18'
export type Review = {
  id: number;
  productId: number;
  author: string;
  stars: number;          // 1 to 5
  text: string;
  date: string;
};
