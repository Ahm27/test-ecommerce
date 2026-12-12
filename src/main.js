import './style.css';
import { calculateCartTotals } from './cart.js';
import { payableCents } from './pricing.js';
import { discount, products } from './products.js';

const productGrid = document.querySelector('#product-grid');
const cart = document.querySelector('#cart');
const cartItems = document.querySelector('#cart-items');
const cartCount = document.querySelector('#cart-count');
const cartStatus = document.querySelector('#cart-status');
const checkout = document.querySelector('#checkout');
const checkoutStatus = document.querySelector('#checkout-status');
const quantities = new Map();
const feedbackTimers = new WeakMap();
const numberFormat = new Intl.NumberFormat('en-EG', { maximumFractionDigits: 2 });
const formatPrice = (price) => numberFormat.format(price) + ' EGP';
const hasDiscount = discount > 0;
const offer = document.querySelector('#offer');

document.querySelector('#environment').textContent = import.meta.env.VITE_APP_ENV;
document.querySelector('#version').textContent = 'v' + import.meta.env.VITE_APP_VERSION;
if (hasDiscount) {
  offer.textContent = `${discount}% off your first order`;
  offer.hidden = false;
}

productGrid.innerHTML = products.map((product) => `
  <article class="product">
    <div class="product-image">
      <img src="${import.meta.env.BASE_URL}images/${product.image}" alt="${product.name}" loading="lazy">
      ${hasDiscount ? `<span class="discount">−${discount}%</span>` : ''}
    </div>
    <div class="product-details">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="prices">
        <strong>${formatPrice(payableCents(product.price, discount) / 100)}</strong>
        ${hasDiscount ? `<del>${formatPrice(product.price)}</del>` : ''}
      </div>
      <button type="button" data-add="${product.id}" aria-label="Add ${product.name} to cart">
        <span class="add-label">Add to cart</span><span class="add-icon" aria-hidden="true">+</span>
      </button>
    </div>
  </article>
`).join('');

function updateCart() {
  const items = products
    .filter((product) => quantities.has(product.id))
    .map((product) => ({ ...product, quantity: quantities.get(product.id) }));

  cartItems.innerHTML = items.map(({ id, name, price, quantity }) => `
    <div class="cart-item">
      <div><strong>${name}</strong><div>${formatPrice(payableCents(price, discount) * quantity / 100)}</div></div>
      <div class="quantity">
        <button type="button" data-product="${id}" data-change="-1" aria-label="Remove one ${name}">−</button>
        <span>${quantity}</span>
        <button type="button" data-product="${id}" data-change="1" aria-label="Add one ${name}">+</button>
      </div>
    </div>
  `).join('') || '<p class="empty">Your cart is empty.</p>';

  const totals = calculateCartTotals(items, discount);
  for (const [key, value] of Object.entries(totals)) {
    document.getElementById(key).textContent = formatPrice(value);
  }
  cartCount.textContent = items.reduce((count, item) => count + item.quantity, 0);
  checkout.disabled = items.length === 0;
}

productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add]');
  if (!button) return;

  const id = button.dataset.add;
  quantities.set(id, (quantities.get(id) ?? 0) + 1);
  checkoutStatus.textContent = '';
  updateCart();
  cartStatus.textContent = `${products.find((product) => product.id === id).name} added. Cart has ${cartCount.textContent} items.`;

  const label = button.querySelector('.add-label');
  const icon = button.querySelector('.add-icon');
  clearTimeout(feedbackTimers.get(button));
  button.classList.add('added');
  label.textContent = 'Added to cart';
  icon.textContent = '✓';
  feedbackTimers.set(button, setTimeout(() => {
    button.classList.remove('added');
    label.textContent = 'Add to cart';
    icon.textContent = '+';
  }, 1600));
});

cartItems.addEventListener('click', (event) => {
  const button = event.target.closest('[data-change]');
  if (!button) return;

  const { product, change } = button.dataset;
  const quantity = quantities.get(product) + Number(change);
  if (quantity === 0) quantities.delete(product);
  else quantities.set(product, quantity);

  updateCart();
  const nextButton = cartItems.querySelector(`[data-product="${product}"][data-change="${change}"]`);
  (nextButton ?? cart.querySelector('.close')).focus();
});

document.querySelector('#open-cart').addEventListener('click', () => cart.showModal());
checkout.addEventListener('click', () => {
  const total = document.querySelector('#total').textContent;
  quantities.clear();
  updateCart();
  cart.querySelector('.close').focus();
  checkoutStatus.textContent = `Demo order placed for ${total}. No payment was collected.`;
});

updateCart();
