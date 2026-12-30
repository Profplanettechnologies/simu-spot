// run with: node scripts/makeStress.ts
import { readFileSync, writeFileSync } from 'node:fs';

const shop = JSON.parse(readFileSync('public/products.json', 'utf8'));

// 2,000 products: the real ten, copied with new ids and names
const products = Array.from({ length: 2000 }, (_, i) => {
  const p = shop[i % shop.length];
  return { ...p, id: i + 1, name: `${p.name} ${i + 1}` };
});

writeFileSync('public/products-stress.json', JSON.stringify(products));
console.log(`Wrote ${products.length} products`);
