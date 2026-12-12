import { payableCents } from './pricing.js';

export function calculateCartTotals(items, discount) {
  let subtotalCents = 0;
  let totalCents = 0;

  for (const { price, quantity } of items) {
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      throw new RangeError('Quantity must be a positive integer.');
    }

    subtotalCents += Math.round(price * 100) * quantity;
    totalCents += payableCents(price, discount) * quantity;
  }

  return {
    subtotal: subtotalCents / 100,
    savings: (subtotalCents - totalCents) / 100,
    total: totalCents / 100,
  };
}
