import { useProducts } from '../hooks/useProducts';
import { linesTotal } from '../state/basket';
import { useBasket, useBasketDispatch } from '../state/basketContext';
import { formatKsh } from '../utils/formatKsh';

const QTY_BUTTON = 'rounded bg-slate-100 px-2 dark:bg-slate-800';

type BasketPanelProps = { onCheckout: () => void };

export function BasketPanel({ onCheckout }: BasketPanelProps) {
  // the same cached list as the shop
  const products = useProducts().data ?? [];
  const lines = useBasket();
  const dispatch = useBasketDispatch();
  const total = linesTotal(lines, products);

  if (lines.length === 0) {
    return <p className="mt-6">Your basket is empty.</p>;
  }
  return (
    <section className="mt-6">
      <h2 className="text-lg font-semibold">Your basket</h2>
      <ul>
        {lines.map((line) => {
          const product = products.find((p) => p.id === line.productId);
          if (!product) return null;
          return (
            <li key={line.productId}
              className="flex items-center gap-2 py-1">
              <span className="flex-1">
                {product.name} x {line.qty}
              </span>
              <span>{formatKsh(product.price * line.qty)}</span>
              <button type="button"
                aria-label={`- One less ${product.name}`}
                onClick={() => dispatch({
                  type: 'decreased', productId: line.productId,
                })}
                className={QTY_BUTTON}>
                -
              </button>
              <button type="button"
                aria-label={`+ One more ${product.name}`}
                onClick={() => dispatch({
                  type: 'increased', productId: line.productId,
                  stock: product.stock,
                })}
                className={QTY_BUTTON}>
                +
              </button>
              <button type="button"
                onClick={() => dispatch({
                  type: 'removed', productId: line.productId,
                })}
                className="text-sm underline">
                Remove
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 font-bold">Total: {formatKsh(total)}</p>
      <div className="mt-2 flex gap-3">
        <button type="button" onClick={onCheckout}
          className="rounded bg-emerald-700 px-3 py-2 text-white
            hover:bg-emerald-800">
          Checkout
        </button>
        <button type="button" onClick={() => dispatch({ type: 'cleared' })}
          className="text-sm underline">
          Clear basket
        </button>
      </div>
    </section>
  );
}
