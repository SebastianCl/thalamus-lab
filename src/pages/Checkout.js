// ============================================
// THALAMUS — Checkout Page
// ============================================

import { router } from '../router.js';
import { store } from '../store.js';
import { formatPrice } from '../utils/helpers.js';
import { showToast } from '../components/Toast.js';
import { showModal, closeModal } from '../components/Modal.js';

const steps = [
  { id: 1, label: 'Contacto', icon: '👤' },
  { id: 2, label: 'Envío', icon: '📦' },
  { id: 3, label: 'Pago', icon: '💳' },
  { id: 4, label: 'Confirmar', icon: '✓' }
];

export function renderCheckout(container) {
  const cart = store.getState().cart;
  const total = store.getCartTotal();
  const shipping = total > 100000 ? 0 : 12000;
  let currentStep = 1;

  // Form data
  const formData = {
    name: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '',
    cardNumber: '', cardName: '', cardExpiry: '', cardCvv: ''
  };

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="checkout page-enter">
        <div class="empty-state">
          <div class="empty-state__icon">🛒</div>
          <h2 class="empty-state__title">No hay productos para pagar</h2>
          <p class="empty-state__desc">Agrega productos a tu carrito primero.</p>
          <a class="btn btn--primary btn--lg" data-navigate="/catalog">Ver Catálogo</a>
        </div>
      </div>
    `;
    container.querySelector('[data-navigate]')?.addEventListener('click', (e) => {
      e.preventDefault();
      router.navigate('/catalog');
    });
    return;
  }

  function render() {
    container.innerHTML = `
      <div class="checkout page-enter">
        <div class="checkout__header">
          <h1 class="checkout__title">Checkout</h1>
          <div class="checkout__steps" id="checkout-steps"></div>
        </div>

        <div class="checkout__form" id="checkout-form"></div>
      </div>
    `;

    // Render steps indicator
    const stepsEl = container.querySelector('#checkout-steps');
    steps.forEach((step, i) => {
      const stepEl = document.createElement('div');
      stepEl.className = `step ${step.id === currentStep ? 'active' : ''} ${step.id < currentStep ? 'completed' : ''}`;
      stepEl.innerHTML = `
        <div class="step__number">${step.id < currentStep ? '✓' : step.id}</div>
        <span class="step__label">${step.label}</span>
      `;
      stepsEl.appendChild(stepEl);

      if (i < steps.length - 1) {
        const line = document.createElement('div');
        line.className = `checkout__step-line ${step.id < currentStep ? 'completed' : ''}`;
        stepsEl.appendChild(line);
      }
    });

    // Render current step content
    const formEl = container.querySelector('#checkout-form');
    
    switch (currentStep) {
      case 1: renderContactStep(formEl); break;
      case 2: renderShippingStep(formEl); break;
      case 3: renderPaymentStep(formEl); break;
      case 4: renderConfirmStep(formEl); break;
    }
  }

  function renderContactStep(formEl) {
    formEl.innerHTML = `
      <div class="checkout__section animate-fade-in-up">
        <h3 class="checkout__section-title">👤 Información de Contacto</h3>
        <div class="checkout__form-grid">
          <div class="input-group full-width">
            <label for="checkout-name">Nombre completo</label>
            <input type="text" class="input" id="checkout-name" placeholder="Tu nombre completo" value="${formData.name}" />
          </div>
          <div class="input-group">
            <label for="checkout-email">Correo electrónico</label>
            <input type="email" class="input" id="checkout-email" placeholder="tu@email.com" value="${formData.email}" />
          </div>
          <div class="input-group">
            <label for="checkout-phone">Teléfono</label>
            <input type="tel" class="input" id="checkout-phone" placeholder="+57 300 000 0000" value="${formData.phone}" />
          </div>
        </div>
      </div>
      <div class="checkout__actions">
        <a class="btn btn--secondary" data-navigate="/cart">← Volver al Carrito</a>
        <button class="btn btn--primary btn--lg" id="next-step" style="flex: 1;">Continuar al Envío →</button>
      </div>
    `;

    formEl.querySelector('#next-step').addEventListener('click', () => {
      formData.name = formEl.querySelector('#checkout-name').value;
      formData.email = formEl.querySelector('#checkout-email').value;
      formData.phone = formEl.querySelector('#checkout-phone').value;

      if (!formData.name || !formData.email) {
        showToast('Completa los campos obligatorios', 'error');
        return;
      }
      currentStep = 2;
      render();
    });

    setupNavigationLinks(formEl);
  }

  function renderShippingStep(formEl) {
    formEl.innerHTML = `
      <div class="checkout__section animate-fade-in-up">
        <h3 class="checkout__section-title">📦 Dirección de Envío</h3>
        <div class="checkout__form-grid">
          <div class="input-group full-width">
            <label for="checkout-address">Dirección</label>
            <input type="text" class="input" id="checkout-address" placeholder="Calle, número, apartamento..." value="${formData.address}" />
          </div>
          <div class="input-group">
            <label for="checkout-city">Ciudad</label>
            <input type="text" class="input" id="checkout-city" placeholder="Tu ciudad" value="${formData.city}" />
          </div>
          <div class="input-group">
            <label for="checkout-state">Departamento</label>
            <input type="text" class="input" id="checkout-state" placeholder="Departamento" value="${formData.state}" />
          </div>
          <div class="input-group">
            <label for="checkout-zip">Código Postal</label>
            <input type="text" class="input" id="checkout-zip" placeholder="000000" value="${formData.zip}" />
          </div>
        </div>
      </div>
      <div class="checkout__actions">
        <button class="btn btn--secondary" id="prev-step">← Contacto</button>
        <button class="btn btn--primary btn--lg" id="next-step" style="flex: 1;">Continuar al Pago →</button>
      </div>
    `;

    formEl.querySelector('#prev-step').addEventListener('click', () => { currentStep = 1; render(); });
    formEl.querySelector('#next-step').addEventListener('click', () => {
      formData.address = formEl.querySelector('#checkout-address').value;
      formData.city = formEl.querySelector('#checkout-city').value;
      formData.state = formEl.querySelector('#checkout-state').value;
      formData.zip = formEl.querySelector('#checkout-zip').value;

      if (!formData.address || !formData.city) {
        showToast('Completa la dirección de envío', 'error');
        return;
      }
      currentStep = 3;
      render();
    });
  }

  function renderPaymentStep(formEl) {
    formEl.innerHTML = `
      <div class="checkout__section animate-fade-in-up">
        <h3 class="checkout__section-title">💳 Método de Pago</h3>
        <div class="checkout__card-preview" id="card-preview">
          <div style="font-size: var(--text-xs); opacity: 0.7;">THALAMUS PAY</div>
          <div class="checkout__card-number" id="card-number-preview">•••• •••• •••• ••••</div>
          <div class="checkout__card-details">
            <span id="card-name-preview">TU NOMBRE</span>
            <span id="card-expiry-preview">MM/AA</span>
          </div>
        </div>
        <div class="checkout__form-grid" style="margin-top: var(--space-6);">
          <div class="input-group full-width">
            <label for="checkout-card-number">Número de tarjeta</label>
            <input type="text" class="input" id="checkout-card-number" placeholder="1234 5678 9012 3456" maxlength="19" value="${formData.cardNumber}" />
          </div>
          <div class="input-group full-width">
            <label for="checkout-card-name">Nombre en la tarjeta</label>
            <input type="text" class="input" id="checkout-card-name" placeholder="Nombre completo" value="${formData.cardName}" />
          </div>
          <div class="input-group">
            <label for="checkout-card-expiry">Fecha de vencimiento</label>
            <input type="text" class="input" id="checkout-card-expiry" placeholder="MM/AA" maxlength="5" value="${formData.cardExpiry}" />
          </div>
          <div class="input-group">
            <label for="checkout-card-cvv">CVV</label>
            <input type="text" class="input" id="checkout-card-cvv" placeholder="123" maxlength="4" value="${formData.cardCvv}" />
          </div>
        </div>
      </div>
      <div class="checkout__actions">
        <button class="btn btn--secondary" id="prev-step">← Envío</button>
        <button class="btn btn--primary btn--lg" id="next-step" style="flex: 1;">Revisar Pedido →</button>
      </div>
    `;

    // Live card preview
    const cardNumInput = formEl.querySelector('#checkout-card-number');
    const cardNameInput = formEl.querySelector('#checkout-card-name');
    const cardExpiryInput = formEl.querySelector('#checkout-card-expiry');

    cardNumInput.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '');
      val = val.replace(/(.{4})/g, '$1 ').trim();
      e.target.value = val;
      formEl.querySelector('#card-number-preview').textContent = val || '•••• •••• •••• ••••';
    });

    cardNameInput.addEventListener('input', (e) => {
      formEl.querySelector('#card-name-preview').textContent = e.target.value.toUpperCase() || 'TU NOMBRE';
    });

    cardExpiryInput.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '');
      if (val.length > 2) val = val.slice(0, 2) + '/' + val.slice(2);
      e.target.value = val;
      formEl.querySelector('#card-expiry-preview').textContent = val || 'MM/AA';
    });

    formEl.querySelector('#prev-step').addEventListener('click', () => { currentStep = 2; render(); });
    formEl.querySelector('#next-step').addEventListener('click', () => {
      formData.cardNumber = formEl.querySelector('#checkout-card-number').value;
      formData.cardName = formEl.querySelector('#checkout-card-name').value;
      formData.cardExpiry = formEl.querySelector('#checkout-card-expiry').value;
      formData.cardCvv = formEl.querySelector('#checkout-card-cvv').value;

      if (!formData.cardNumber || !formData.cardName || !formData.cardExpiry || !formData.cardCvv) {
        showToast('Completa los datos de pago', 'error');
        return;
      }
      currentStep = 4;
      render();
    });
  }

  function renderConfirmStep(formEl) {
    formEl.innerHTML = `
      <div class="checkout__section animate-fade-in-up">
        <h3 class="checkout__section-title">📋 Resumen del Pedido</h3>
        <div id="order-items"></div>
        <div class="divider" style="margin: var(--space-4) 0;"></div>
        <div style="display: flex; flex-direction: column; gap: var(--space-2);">
          <div style="display: flex; justify-content: space-between; font-size: var(--text-sm); color: var(--color-text-secondary);">
            <span>Subtotal</span><span>${formatPrice(total)}</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: var(--text-sm); color: var(--color-text-secondary);">
            <span>Envío</span><span>${shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span>
          </div>
          <div class="divider" style="margin: var(--space-2) 0;"></div>
          <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: var(--text-xl);">
            <span>Total</span><span style="color: var(--color-primary);">${formatPrice(total + shipping)}</span>
          </div>
        </div>
      </div>

      <div class="checkout__section animate-fade-in-up delay-200">
        <h3 class="checkout__section-title">📍 Datos del Pedido</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); font-size: var(--text-sm);">
          <div>
            <div style="color: var(--color-text-muted); margin-bottom: var(--space-1);">Contacto</div>
            <div>${formData.name}</div>
            <div style="color: var(--color-text-secondary);">${formData.email}</div>
            <div style="color: var(--color-text-secondary);">${formData.phone}</div>
          </div>
          <div>
            <div style="color: var(--color-text-muted); margin-bottom: var(--space-1);">Envío</div>
            <div>${formData.address}</div>
            <div style="color: var(--color-text-secondary);">${formData.city}, ${formData.state}</div>
            <div style="color: var(--color-text-secondary);">${formData.zip}</div>
          </div>
          <div>
            <div style="color: var(--color-text-muted); margin-bottom: var(--space-1);">Pago</div>
            <div>•••• •••• •••• ${formData.cardNumber.slice(-4)}</div>
          </div>
        </div>
      </div>

      <div class="checkout__actions">
        <button class="btn btn--secondary" id="prev-step">← Modificar</button>
        <button class="btn btn--primary btn--lg animate-glow-pulse" id="confirm-order" style="flex: 1;">
          ⚡ Confirmar Pedido — ${formatPrice(total + shipping)}
        </button>
      </div>
    `;

    // Render order items
    const itemsEl = formEl.querySelector('#order-items');
    cart.forEach(item => {
      const el = document.createElement('div');
      el.className = 'checkout__summary-item';

      const thumbStyle = item.thumbnail
        ? `background-image: url(${item.thumbnail}); background-size: cover;`
        : `background: var(--color-surface-elevated); display: flex; align-items: center; justify-content: center; font-size: 20px;`;

      el.innerHTML = `
        <div style="width: 60px; height: 72px; border-radius: var(--radius-sm); ${thumbStyle}; flex-shrink: 0;">
          ${!item.thumbnail ? '👕' : ''}
        </div>
        <div class="checkout__summary-item-info">
          <div class="checkout__summary-item-name">${item.name}</div>
          <div class="checkout__summary-item-detail">${item.typeName} • ${item.color} × ${item.quantity}</div>
        </div>
        <div class="checkout__summary-item-price">${formatPrice(item.price * item.quantity)}</div>
      `;
      itemsEl.appendChild(el);
    });

    formEl.querySelector('#prev-step').addEventListener('click', () => { currentStep = 3; render(); });
    formEl.querySelector('#confirm-order').addEventListener('click', () => {
      // Show confirmation modal
      const orderNumber = 'TH-' + Date.now().toString(36).toUpperCase();
      
      const content = document.createElement('div');
      content.className = 'order-confirmation';
      content.innerHTML = `
        <div class="order-confirmation__icon">✓</div>
        <h2 class="order-confirmation__title">¡Pedido Confirmado!</h2>
        <p class="order-confirmation__desc">Gracias por tu compra, ${formData.name}. Recibirás un email de confirmación en ${formData.email}.</p>
        <p class="order-confirmation__number">Pedido: ${orderNumber}</p>
        <button class="btn btn--primary btn--lg" id="order-home-btn">Volver al Inicio</button>
      `;

      showModal({
        title: '',
        content: content,
        onClose: () => {
          store.clearCart();
          router.navigate('/');
          window.scrollTo(0, 0);
        }
      });

      content.querySelector('#order-home-btn').addEventListener('click', () => {
        closeModal();
        store.clearCart();
        router.navigate('/');
        window.scrollTo(0, 0);
      });
    });
  }

  function setupNavigationLinks(el) {
    el.querySelectorAll('[data-navigate]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        router.navigate(link.dataset.navigate);
        window.scrollTo(0, 0);
      });
    });
  }

  render();
}
