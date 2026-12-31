import { useParams } from 'react-router';
import { ProductDetails } from '../components/ProductDetails';
import { SaveButton } from '../components/SaveButton';
import { useProduct } from '../hooks/useProducts';
import { useBasket, useBasketDispatch } from '../state/basketContext';
import { NotFoundPage } from './NotFoundPage';

export function ProductPage() {
  const { id } = useParams();   // a string, or undefined
  const basket = useBasket();
  const dispatch = useBasketDispatch();
  const load = useProduct(Number(id));

  if (load.status === 'pending') {
    return <p role="status">Loading the product...</p>;
  }
  if (load.status === 'error') {
    return (
      <p role="alert">
        We could not load the product. Please try again.
      </p>
    );
  }

  const product = load.data;
  if (product === null) return <NotFoundPage />;   // the API said 404

  return (
    <>
      <ProductDetails
        key={product.id}
        product={product}
        inBasket={
          basket.find((l) => l.productId === product.id)?.qty ?? 0}
        onAdd={(qty) => dispatch({
          type: 'added', productId: product.id, qty, stock: product.stock,
        })}
      />
      <SaveButton productId={product.id} />
    </>
  );
}
