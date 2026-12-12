import { describe, expect, it } from 'vitest';
import { calculatePrice, payableCents } from '../src/pricing.js';

describe('Discount calculation', () => {
  it('applies a 10% discount', () => {
    expect(calculatePrice(1000, 10)).toBe(900);
  });

  it('applies a 20% discount', () => {
    expect(calculatePrice(1000, 20)).toBe(800);
  });

  it('keeps the original price with a 0% discount', () => {
    expect(calculatePrice(1000, 0)).toBe(1000);
  });

  it('charges zero with a 100% discount', () => {
    expect(calculatePrice(1000, 100)).toBe(0);
  });

  it.each([-1, 101, NaN, Infinity, '10'])('rejects an invalid discount of %s', (discount) => {
    expect(() => calculatePrice(1000, discount)).toThrow(RangeError);
  });

  it('rejects negative prices', () => {
    expect(() => calculatePrice(-100, 10)).toThrow(RangeError);
  });

  it('rounds the payable price to the nearest piastre', () => {
    expect(payableCents(10.05, 10)).toBe(905);
  });
});
