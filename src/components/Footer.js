// ============================================
// THALAMUS — Footer Component
// ============================================

import { router } from '../router.js';

export function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';

  footer.innerHTML = `
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <h3 style="font-size: var(--text-xl); font-weight: 800; margin-bottom: var(--space-2);">
            <span class="text-gradient">THALAMUS</span>
          </h3>
          <p>Diseña tu propia ropa. Expresa tu creatividad con estampados únicos en prendas de alta calidad. Moda urbana hecha a tu medida.</p>
          <div class="footer__social">
            <a class="footer__social-link" href="#" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a class="footer__social-link" href="#" aria-label="TikTok">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1 0-5.78 2.92 2.92 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.57 6.33 6.33 0 0 0 9.37 22a6.33 6.33 0 0 0 6.37-6.23V9.12a8.16 8.16 0 0 0 3.85.96V6.69z"/>
              </svg>
            </a>
            <a class="footer__social-link" href="#" aria-label="Twitter / X">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/>
              </svg>
            </a>
            <a class="footer__social-link" href="#" aria-label="YouTube">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.13C5.12 19.56 12 19.56 12 19.56s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4 class="footer__col-title">Tienda</h4>
          <a class="footer__link" data-navigate="/catalog">Catálogo</a>
          <a class="footer__link" data-navigate="/customize/crew-1">Personalizar</a>
          <a class="footer__link" data-navigate="/catalog">Camisillas</a>
          <a class="footer__link" data-navigate="/catalog">Cuello Redondo</a>
          <a class="footer__link" data-navigate="/catalog">Cuello V</a>
        </div>

        <div>
          <h4 class="footer__col-title">Ayuda</h4>
          <a class="footer__link" href="#">Preguntas Frecuentes</a>
          <a class="footer__link" href="#">Envíos</a>
          <a class="footer__link" href="#">Devoluciones</a>
          <a class="footer__link" href="#">Contacto</a>
          <a class="footer__link" href="#">Términos</a>
        </div>

        <div>
          <h4 class="footer__col-title">Newsletter</h4>
          <p class="footer__newsletter" style="color: var(--color-text-secondary); font-size: var(--text-sm); margin-bottom: var(--space-4);">
            Recibe ofertas exclusivas y novedades directamente en tu correo.
          </p>
          <div class="footer__newsletter-form">
            <input type="email" class="input" placeholder="tu@email.com" style="flex:1; border-radius: 9999px; padding: 0.75rem 1.25rem; font-size: 0.875rem;" />
            <button class="btn btn--primary btn--sm">→</button>
          </div>
        </div>
      </div>

      <div class="footer__bottom">
        <span>© 2026 Thalamus. Todos los derechos reservados.</span>
        <span style="display: flex; align-items: center; gap: 4px;">
          Hecho con <span style="color: var(--color-primary);">♥</span> y creatividad
        </span>
      </div>
    </div>
  `;

  // Navigation clicks
  footer.querySelectorAll('[data-navigate]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      router.navigate(el.dataset.navigate);
      window.scrollTo(0, 0);
    });
  });

  return footer;
}
