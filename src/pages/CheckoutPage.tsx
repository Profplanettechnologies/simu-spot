import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router';
import { placeOrder } from '../api/shop';
import { CheckoutForm } from '../components/CheckoutForm';
import { OrderConfirmation } from '../components/OrderConfirmation';
import { useProducts } from '../hooks/useProducts';
import { linesTotal } from '../state/basket';
import { useBasket, useBasketDispatch } from '../state/basketContext';

export function CheckoutPage() {
  // the same cached list as the shop
  const products = useProducts().data ?? [];
  const navigate = useNavigate();
  const basket = useBasket();
  const dispatch = useBasketDispatch();
  const total = linesTotal(basket, products);

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: placeOrder,
    onSuccess: () => {
      dispatch({ type: 'cleared' });
      // the shelf changed: every products query is out of date
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  if (mutation.isSuccess) {
    return (
      <OrderConfirmation order={mutation.data}
        onDone={() => navigate('/')} />
    );
  }
  if (basket.length === 0) {
    return (
      <p className="mt-6">
        Your basket is empty.{' '}
        <Link to="/" className="underline">Back to the shop</Link>
      </p>
    );
  }
  return (
    <CheckoutForm
      total={total}
      sending={mutation.isPending}
      // a promise the form awaits: a refusal comes back to it
      onPlaceOrder={(customer) =>
        mutation.mutateAsync({ customer, lines: basket })}
      onCancel={() => navigate('/basket')}
    />
  );
}
