import { z } from 'zod';

export const AREAS =
  ['CBD', 'Westlands', 'Kilimani', 'Eastlands', 'Thika Road'] as const;

// 07 or 01, then eight more digits: ten in all
const PHONE = /^0[17]\d{8}$/;

// the checkout rules, written once: the form, the type and
// the pretend server all use them
export const checkoutSchema = z.object({
  name: z.string().trim()
    .min(2, 'Enter your name, at least 2 letters.'),
  phone: z.string()
    .overwrite((s) => s.replaceAll(' ', ''))  // keep the digits
    .regex(PHONE, 'Enter 10 digits starting 07 or 01.'),
  area: z.enum(AREAS, 'Choose where we should deliver.'),
  payment: z.enum(['mpesa', 'cash']),
  notes: z.string(),
  agree: z.boolean()
    .refine((ticked) => ticked, 'Tick the box so we can call you.'),
});

export type Checkout = z.infer<typeof checkoutSchema>;
export type Area = Checkout['area'];
