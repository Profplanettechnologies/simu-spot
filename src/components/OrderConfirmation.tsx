import { useEffect, useRef } from 'react';
import type { Order } from '../types';
import { formatKsh } from '../utils/formatKsh';

type OrderConfirmationProps = { order: Order; onDone: () => void };

export function OrderConfirmation({
  order,
  onDone,
}: OrderConfirmationProps) {
  const { id, customer, items, total } = order;
  const headingRef = useRef<HTMLHeadingElement>(null);

  // the button that had focus is gone: bring focus here
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section
      className="mt-6 rounded-xl border border-emerald-700 p-4">
      <h2 ref={headingRef} tabIndex={-1} className="font-semibold">
        Thank you, {customer.name}!
      </h2>
      <p>Order number {id}</p>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <p>Pay {formatKsh(total)} on delivery to {customer.area}.</p>
      <button type="button" onClick={onDone} className="underline">
        Keep shopping
      </button>
    </section>
  );
}
