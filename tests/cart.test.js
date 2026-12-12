import { describe, expect, it } from 'vitest';
import { calculateCartTotals } from '../src/cart.js';

describe('Shopping cart totals', () => {
  const items = [
    { price: 1000, quantity: 1 },
    { price: 500, quantity: 2 },
  ];

  it('adds quantities and applies the discount to each item', () => {
    expect(calculateCartTotals(items, 10)).toEqual({
      subtotal: 2000,
      savings: 200,
      total: 1800,
    });
  });

  it('keeps the payable total at zero for a fully discounted order', () => {
    expect(calculateCartTotals(items, 100).total).toBe(0);
  });

  it('returns zero totals for an empty cart', () => {
    expect(calculateCartTotals([], 10)).toEqual({ subtotal: 0, savings: 0, total: 0 });
  });

  it('rejects a negative quantity instead of generating a negative total', () => {
    expect(() => calculateCartTotals([{ price: 500, quantity: -1 }], 10)).toThrow(RangeError);
  });

  it('rejects invalid pricing instead of generating a negative total', () => {
    expect(() => calculateCartTotals(items, 110)).toThrow(RangeError);
  });
});

