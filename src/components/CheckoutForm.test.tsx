import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { CheckoutForm } from './CheckoutForm';

// a stand-in for the page: records calls, and its promise never
// settles, like a slow network, so the order stays in flight
function renderForm() {
  const onPlaceOrder = vi.fn(() => new Promise(() => {}));
  render(<CheckoutForm total={2400} sending={false}
    onPlaceOrder={onPlaceOrder} onCancel={() => {}} />);
  return onPlaceOrder;
}

test('an empty submit shows every message and focuses the name',
  async () => {
    const user = userEvent.setup();
    const onPlaceOrder = renderForm();
    await user.click(screen.getByRole('button', { name: /Place order/ }));

    const name = screen.getByLabelText('Your name');
    // focus moves in an effect, just after the messages draw
    await waitFor(() => expect(name).toHaveFocus());
    expect(name).toHaveAccessibleDescription(
      'Enter your name, at least 2 letters.');
    expect(onPlaceOrder).not.toHaveBeenCalled();
  });

test('a valid order is sent once, cleaned by the schema', async () => {
  const user = userEvent.setup();
  const onPlaceOrder = renderForm();
  await user.type(screen.getByLabelText('Your name'), ' Achieng ');
  await user.type(screen.getByLabelText('Phone number'), '0712 345 678');
  await user.selectOptions(screen.getByLabelText('Delivery area'),
    'Kilimani');
  await user.click(
    screen.getByLabelText('Simu Spot may call me to confirm'));
  await user.dblClick(screen.getByRole('button', { name: /Place order/ }));

  expect(onPlaceOrder).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('button', { name: 'Placing order...' }))
    .toBeDisabled();
  expect(onPlaceOrder).toHaveBeenCalledWith({
    name: 'Achieng', phone: '0712345678', area: 'Kilimani',
    payment: 'mpesa', notes: '', agree: true,
  });
});
