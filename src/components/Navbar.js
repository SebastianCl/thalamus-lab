// ============================================
// THALAMUS — Navbar Component
// ============================================

import { store } from '../store.js';
import { router } from '../router.js';

const LOGO_SVG = `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="navBolt" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffd700"/>
      <stop offset="100%" stop-color="#ffaa00"/>
    </linearGradient>
    <linearGradient id="navBrain" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff69b4"/>
      <stop offset="100%" stop-color="#ff1493"/>
    </linearGradient>
  </defs>
  <circle cx="20" cy="17" r="13" fill="url(#navBrain)" opacity="0.9"/>
  <path d="M15 13c0-1 1-3 5-3s5 2 5 3" stroke="rgba(255,255,255,0.3)" stroke-width="1" fill="none"/>
  <path d="M13 18c0 0 2 1 7 1s7-1 7-1" stroke="rgba(255,255,255,0.2)" stroke-width="1" fill="none"/>
  <polygon points="22,24 18,32 20,32 18,37 25,30 22,30 24,24" fill="url(#navBolt)"/>
</svg>`;

const CART_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
</svg>`;

export function renderNavbar() {
  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.id = 'navbar';

  const currentPath = router.getCurrentPath();

  nav.innerHTML = `
    <div class="navbar__inner">
      <a class="navbar__logo" data-navigate="/">
        <span class="navbar__logo-icon">${LOGO_SVG}</span>
        <span class="text-gradient">THALAMUS</span>
      </a>

      <div class="navbar__links" id="navbar-links">
        <a class="navbar__link ${currentPath === '/' ? 'active' : ''}" data-navigate="/">Inicio</a>
        <a class="navbar__link ${currentPath === '/catalog' ? 'active' : ''}" data-navigate="/catalog">Catálogo</a>
        <a class="navbar__link ${currentPath.startsWith('/customize') ? 'active' : ''}" data-navigate="/customize/crew-1">Crear Diseño</a>
      </div>

      <div class="navbar__actions">
        <a class="btn btn--primary btn--sm" data-navigate="/customize/crew-1">Personalizar</a>
        <button class="navbar__cart-btn" data-navigate="/cart" id="navbar-cart-btn">
          ${CART_SVG}
          <span class="navbar__cart-count" id="navbar-cart-count" style="display:none;">0</span>
        </button>
        <button class="navbar__mobile-toggle" id="navbar-mobile-toggle">
          <span></span>
        </button>
      </div>
    </div>
  `;

  // Scroll behavior
  const onScroll = () => {
    if (window.scrollY > 30) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Navigation clicks
  nav.querySelectorAll('[data-navigate]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      router.navigate(el.dataset.navigate);
      // Close mobile menu
      document.getElementById('navbar-links')?.classList.remove('open');
      document.getElementById('navbar-mobile-toggle')?.classList.remove('open');
    });
  });

  // Mobile toggle
  nav.querySelector('#navbar-mobile-toggle').addEventListener('click', () => {
    document.getElementById('navbar-links')?.classList.toggle('open');
    document.getElementById('navbar-mobile-toggle')?.classList.toggle('open');
  });

  // Update cart count
  updateCartCount();
  store.subscribe('navbar', () => updateCartCount());

  return nav;
}

export function updateCartCount() {
  const count = store.getCartCount();
  const el = document.getElementById('navbar-cart-count');
  if (el) {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  }
}

export function updateActiveLink() {
  const currentPath = router.getCurrentPath();
  document.querySelectorAll('.navbar__link').forEach(link => {
    const target = link.dataset.navigate;
    if (target === currentPath || (target !== '/' && currentPath.startsWith(target))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}
