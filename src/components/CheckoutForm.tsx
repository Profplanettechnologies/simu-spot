import { useEffect, useEffectEvent, useRef } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { AREAS, checkoutSchema } from '../schemas/checkout';
import type { Checkout } from '../schemas/checkout';
import { formatKsh } from '../utils/formatKsh';

// the fields in screen order: the schema lists them that way
const FIELDS = Object.keys(checkoutSchema.shape) as (keyof Checkout)[];
const BOX = 'mt-1 w-full rounded-lg border px-3 py-2 '
  + 'aria-invalid:border-red-700 dark:bg-slate-800';

type CheckoutFormProps = {
  total: number;
  sending: boolean;
  onPlaceOrder: (form: Checkout) => Promise<unknown>;
  onCancel: () => void;
};

export function CheckoutForm({
  total,
  sending,
  onPlaceOrder,
  onCancel,
}: CheckoutFormProps) {
  const {
    register, handleSubmit, setFocus, setError,
    formState: { errors, submitCount, isSubmitting },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    mode: 'onTouched',      // check a field once it loses focus
    shouldFocusError: false,
    defaultValues: {        // no area: the select starts on ''
      name: '', phone: '', payment: 'mpesa', notes: '', agree: false,
    },
  });

  // reads the newest errors, but is not a reason to run the effect
  const focusFirstError = useEffectEvent(() => {
    const first = FIELDS.find((field) => errors[field]);
    if (first) setFocus(first);
    else if (errors.root?.server) serverErrorRef.current?.focus();
  });

  // after each submit has drawn its messages
  useEffect(() => {
    focusFirstError();
  }, [submitCount]);

  const busy = sending || isSubmitting;
  // the refusal message: focused when the order comes back refused
  const serverErrorRef = useRef<HTMLParagraphElement>(null);

  // runs only when every rule passes; data is already cleaned
  async function placeOrder(data: Checkout) {
    try {
      await onPlaceOrder(data);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Please try again.';
      setError('root.server', { message });   // the whole form
    }
  }

  // the ARIA props that link a field to its message
  function described(field: keyof Checkout) {
    const bad = errors[field] !== undefined;
    return {
      'aria-invalid': bad,
      'aria-describedby': bad ? `${field}-error` : undefined,
    };
  }

  // the message, with the id that aria-describedby points at
  function errorText(field: keyof Checkout) {
    const message = errors[field]?.message;
    if (!message) return null;
    return (
      <p id={`${field}-error`}
        className="text-sm text-red-700 dark:text-red-300">
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(placeOrder)} noValidate
      className="mt-6 space-y-3 rounded-xl border p-4">
      <h2 className="font-semibold">Checkout</h2>
      {errors.root?.server && (
        <p role="alert" ref={serverErrorRef} tabIndex={-1}
          className="text-red-700 dark:text-red-300">
          We could not place your order. {errors.root.server.message}
        </p>
      )}
      <div>
        <label htmlFor="name">Your name</label>
        <input id="name" autoComplete="name" {...register('name')}
          {...described('name')} className={BOX} />
        {errorText('name')}
      </div>
      <div>
        <label htmlFor="phone">Phone number</label>
        <input id="phone" type="tel" autoComplete="tel"
          {...register('phone')} {...described('phone')}
          className={BOX} />
        {errorText('phone')}
      </div>
      <div>
        <label htmlFor="area">Delivery area</label>
        <select id="area" {...register('area')}
          {...described('area')} className={BOX}>
          <option value="">Choose an area</option>
          {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
        {errorText('area')}
      </div>
      <fieldset>
        <legend>Pay the rider with</legend>
        <label>
          <input type="radio" value="mpesa"
            {...register('payment')} /> M-Pesa
        </label>{' '}
        <label>
          <input type="radio" value="cash"
            {...register('payment')} /> Cash
        </label>
      </fieldset>
      <div>
        <label htmlFor="notes">Directions (optional)</label>
        <textarea id="notes" {...register('notes')}
          className={BOX} />
      </div>
      <div>
        <label>
          <input id="agree" type="checkbox" {...register('agree')}
            {...described('agree')} />{' '}
          Simu Spot may call me to confirm
        </label>
        {errorText('agree')}
      </div>
      <button type="submit" disabled={busy}
        className="rounded bg-emerald-700 px-4 py-2 text-white
          hover:bg-emerald-800 disabled:opacity-50">
        {busy ? 'Placing order...' : `Place order, ${formatKsh(total)}`}
      </button>{' '}
      <button type="button" onClick={onCancel}
        className="text-sm underline">
        Cancel
      </button>
    </form>
  );
}
