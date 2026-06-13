// ============================================
// THALAMUS — Shopping Cart Page
// ============================================

import { router } from '../router.js';
import { store } from '../store.js';
import { formatPrice } from '../utils/helpers.js';
import { showToast } from '../components/Toast.js';

export function renderCart(container) {
  function render() {
    const cart = store.getState().cart;
    const total = store.getCartTotal();
    const count = store.getCartCount();
    const shipping = total > 100000 ? 0 : 12000;

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="cart-page page-enter">
          <div class="empty-state">
            <div class="empty-state__icon">🛒</div>
            <h2 class="empty-state__title">Tu carrito está vacío</h2>
            <p class="empty-state__desc">¡Explora nuestro catálogo y diseña tu propia prenda!</p>
            <a class="btn btn--primary btn--lg" data-navigate="/catalog">
              Ver Catálogo
            </a>
          </div>
        </div>
      `;
      container.querySelector('[data-navigate]')?.addEventListener('click', (e) => {
        e.preventDefault();
        router.navigate('/catalog');
        window.scrollTo(0, 0);
      });
      return;
    }

    container.innerHTML = `
      <div class="cart-page page-enter">
        <div class="cart-page__header">
          <h1 class="cart-page__title">Tu Carrito</h1>
          <p class="cart-page__count">${count} ${count === 1 ? 'producto' : 'productos'}</p>
        </div>

        <div id="cart-items"></div>

        <div class="cart-summary">
          <div class="cart-summary__row">
            <span>Subtotal</span>
            <span>${formatPrice(total)}</span>
          </div>
          <div class="cart-summary__row">
            <span>Envío</span>
            <span>${shipping === 0 ? '<span style="color: var(--color-success);">Gratis</span>' : formatPrice(shipping)}</span>
          </div>
          ${total < 100000 ? `<div class="cart-summary__row" style="color: var(--color-primary); font-size: var(--text-xs);">
            <span>¡Envío gratis en compras superiores a ${formatPrice(100000)}!</span>
            <span></span>
          </div>` : ''}
          <div class="cart-summary__total">
            <span>Total</span>
            <span>${formatPrice(total + shipping)}</span>
          </div>
          <div class="cart-summary__actions">
            <a class="btn btn--secondary" data-navigate="/catalog">← Seguir Comprando</a>
            <a class="btn btn--primary btn--lg" data-navigate="/checkout" style="flex: 1;">Ir al Checkout</a>
          </div>
        </div>
      </div>
    `;

    // Render cart items
    const itemsContainer = container.querySelector('#cart-items');
    cart.forEach(item => {
      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item animate-fade-in';

      const thumbStyle = item.thumbnail
        ? `background-image: url(${item.thumbnail}); background-size: cover; background-position: center;`
        : `background: var(--color-surface-elevated); display: flex; align-items: center; justify-content: center; font-size: 32px;`;

      itemEl.innerHTML = `
        <div class="cart-item__image" style="${thumbStyle}">
          ${!item.thumbnail ? '👕' : ''}
        </div>
        <div class="cart-item__info">
          <div class="cart-item__name">${item.name}</div>
          <div class="cart-item__details">
            ${item.typeName} • ${item.color} • ${item.designDescription}
          </div>
          <div style="margin-top: var(--space-3);">
            <div class="qty-selector">
              <button class="qty-minus" data-id="${item.cartId}">−</button>
              <span>${item.quantity}</span>
              <button class="qty-plus" data-id="${item.cartId}">+</button>
            </div>
          </div>
        </div>
        <div class="cart-item__actions">
          <div class="cart-item__price">${formatPrice(item.price * item.quantity)}</div>
          <button class="cart-item__remove" data-remove="${item.cartId}">Eliminar</button>
        </div>
      `;
      itemsContainer.appendChild(itemEl);
    });

    // Event handlers
    container.querySelectorAll('.qty-minus').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const item = cart.find(i => i.cartId === id);
        if (item) {
          store.updateCartItemQty(id, item.quantity - 1);
          render();
        }
      });
    });

    container.querySelectorAll('.qty-plus').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const item = cart.find(i => i.cartId === id);
        if (item) {
          store.updateCartItemQty(id, item.quantity + 1);
          render();
        }
      });
    });

    container.querySelectorAll('[data-remove]').forEach(btn => {
      btn.addEventListener('click', () => {
        store.removeFromCart(btn.dataset.remove);
        showToast('Producto eliminado del carrito', 'info');
        render();
      });
    });

    container.querySelectorAll('[data-navigate]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        router.navigate(el.dataset.navigate);
        window.scrollTo(0, 0);
      });
    });
  }

  render();
}
