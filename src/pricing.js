export function calculatePrice(price, discount) {
  if (!Number.isFinite(price) || price < 0) {
    throw new RangeError('Price must be a finite, non-negative number.');
  }
  if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
    throw new RangeError('Discount must be a number from 0 to 100.');
  }
  return price-(price*discount/100);
}

export function payableCents(price, discount) {
  return Math.max(0, Math.round(calculatePrice(price, discount) * 100));
}
































// export function calculatePrice(price, discount) {
//   if (!Number.isFinite(price) || price < 0) {
//     throw new RangeError('Price must be a finite, non-negative number.');
//   }
//   if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
//     throw new RangeError('Discount must be a number from 0 to 100.');
//   }

//   return price - (price * discount );
// }