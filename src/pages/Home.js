// ============================================
// THALAMUS — Home Page
// ============================================

import { router } from '../router.js';
import { getFeaturedProducts } from '../data/products.js';
import { formatPrice, setupScrollReveal } from '../utils/helpers.js';

const productImages = {
  tank: '/images/product-tank.png',
  crew: '/images/product-crew.png',
  vneck: '/images/product-vneck.png'
};

const testimonials = [
  { name: 'Valentina R.', initials: 'VR', text: '¡Increíble calidad! Diseñé mi propia camiseta y el resultado fue exactamente como lo imaginé. La tela es suave y los colores del estampado son vibrantes.', rating: 5 },
  { name: 'Andrés M.', initials: 'AM', text: 'El personalizador es súper fácil de usar. En 5 minutos tenía mi diseño listo. La entrega fue rápida y el producto es de primera.', rating: 5 },
  { name: 'Camila S.', initials: 'CS', text: 'Regalé camisetas personalizadas a mi grupo de amigos y todos quedaron encantados. Definitivamente volveré a comprar.', rating: 5 },
  { name: 'Santiago L.', initials: 'SL', text: 'La mejor experiencia de compra online que he tenido. El diseñador interactivo es genial y las prendas son de excelente calidad.', rating: 4 },
  { name: 'Isabella G.', initials: 'IG', text: 'Me encanta poder expresar mi estilo personal. Los diseños predeterminados son hermosos y la personalización es infinita.', rating: 5 },
];

export function renderHome(container) {
  container.innerHTML = `
    <!-- HERO -->
    <section class="hero" id="hero">
      <div class="hero__bg">
        <img src="/images/hero.png" alt="Modelo con ropa personalizada Thalamus" loading="eager" />
        <div></div>
      </div>
      <div class="hero__particles" id="hero-particles"></div>
      <div class="hero__content">
        <div class="hero__badge animate-fade-in-down">
          <span>⚡</span> Nueva Colección 2026
        </div>
        <h1 class="hero__title">
          Diseña <span class="text-gradient">Tu Propia</span> Ropa
        </h1>
        <p class="hero__subtitle">
          Expresa tu creatividad con estampados únicos. Elige tu prenda, crea tu diseño y recíbela en tu puerta.
        </p>
        <div class="hero__actions">
          <a class="btn btn--primary btn--lg" data-navigate="/customize/crew-1" id="hero-cta">
            <span>🎨</span> Crear Mi Diseño
          </a>
          <a class="btn btn--secondary btn--lg" data-navigate="/catalog" id="hero-catalog">
            Ver Catálogo
          </a>
        </div>
      </div>
      <div class="hero__scroll-indicator">
        <span>Descubre</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 5v14M5 12l7 7 7-7"/>
        </svg>
      </div>
    </section>

    <!-- FEATURED PRODUCTS -->
    <section class="section" id="featured-products">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-header__tag">Lo Más Nuevo</span>
          <h2 class="section-header__title">Productos Destacados</h2>
          <p class="section-header__desc">Explora nuestras prendas más populares y personalízalas a tu gusto.</p>
        </div>
        <div class="product-grid" id="featured-grid"></div>
        <div style="text-align: center; margin-top: var(--space-10);" class="reveal">
          <a class="btn btn--secondary" data-navigate="/catalog">Ver Catálogo Completo →</a>
        </div>
      </div>
    </section>

    <!-- PROCESS -->
    <section class="section" style="background: var(--color-surface);" id="how-it-works">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-header__tag">¿Cómo Funciona?</span>
          <h2 class="section-header__title">3 Pasos Para Tu Diseño</h2>
          <p class="section-header__desc">Personalizar tu ropa nunca fue tan fácil. Sigue estos simples pasos.</p>
        </div>
        <div class="process">
          <div class="process__step reveal delay-100">
            <span class="process__step-number">01</span>
            <div class="process__step-icon">👕</div>
            <h3 class="process__step-title">Elige Tu Prenda</h3>
            <p class="process__step-desc">Selecciona entre camisillas, cuello redondo o cuello V en el color que prefieras.</p>
          </div>
          <div class="process__step reveal delay-300">
            <span class="process__step-number">02</span>
            <div class="process__step-icon">🎨</div>
            <h3 class="process__step-title">Personaliza</h3>
            <p class="process__step-desc">Usa nuestro diseñador interactivo para crear tu estampado único o elige uno de nuestros diseños.</p>
          </div>
          <div class="process__step reveal delay-500">
            <span class="process__step-number">03</span>
            <div class="process__step-icon">📦</div>
            <h3 class="process__step-title">Recíbela</h3>
            <p class="process__step-desc">Realizamos tu pedido con la mejor calidad de impresión y te lo enviamos a donde estés.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section" id="testimonials">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-header__tag">Testimonios</span>
          <h2 class="section-header__title">Lo Que Dicen Nuestros Clientes</h2>
          <p class="section-header__desc">Miles de personas ya diseñaron su propia ropa con Thalamus.</p>
        </div>
        <div class="testimonials-track reveal" id="testimonials-track"></div>
      </div>
    </section>

    <!-- CTA BANNER -->
    <section class="section" id="cta-section">
      <div class="container">
        <div class="cta-banner reveal">
          <h2 class="cta-banner__title">¿Listo Para Crear?</h2>
          <p class="cta-banner__desc">Tu próxima prenda favorita está a solo un clic de distancia. Diseña algo único hoy.</p>
          <a class="btn btn--lg" data-navigate="/customize/crew-1">
            ⚡ Empezar Ahora
          </a>
        </div>
      </div>
    </section>
  `;

  // Render featured products
  const grid = container.querySelector('#featured-grid');
  const featured = getFeaturedProducts();
  featured.forEach((product, i) => {
    const card = document.createElement('div');
    card.className = `product-card reveal delay-${(i + 1) * 200}`;
    card.innerHTML = `
      <div class="product-card__image-wrap">
        <img src="${productImages[product.type]}" alt="${product.name}" loading="lazy" />
        <div class="product-card__overlay">
          <button class="btn btn--primary btn--sm">Personalizar</button>
        </div>
      </div>
      <div class="product-card__body">
        <span class="product-card__type">${product.typeName}</span>
        <h3 class="product-card__name">${product.name}</h3>
        <span class="product-card__price">${formatPrice(product.price)}</span>
      </div>
    `;
    card.addEventListener('click', () => router.navigate(`/customize/${product.id}`));
    grid.appendChild(card);
  });

  // Render testimonials
  const track = container.querySelector('#testimonials-track');
  testimonials.forEach(t => {
    const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
    const card = document.createElement('div');
    card.className = 'testimonial-card';
    card.innerHTML = `
      <div class="testimonial-card__header">
        <div class="testimonial-card__avatar">${t.initials}</div>
        <div>
          <div class="testimonial-card__name">${t.name}</div>
          <div class="star-rating">${stars}</div>
        </div>
      </div>
      <p class="testimonial-card__text">"${t.text}"</p>
    `;
    track.appendChild(card);
  });

  // Generate particles
  const particleContainer = container.querySelector('#hero-particles');
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.className = 'hero__particle';
    particle.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      --drift-x: ${(Math.random() - 0.5) * 100}px;
      --drift-y: ${-50 - Math.random() * 100}px;
      animation-duration: ${3 + Math.random() * 4}s;
      animation-delay: ${Math.random() * 5}s;
      width: ${2 + Math.random() * 4}px;
      height: ${2 + Math.random() * 4}px;
      background: ${Math.random() > 0.5 ? 'var(--color-primary)' : 'var(--color-accent)'};
    `;
    particleContainer.appendChild(particle);
  }

  // Navigation
  container.querySelectorAll('[data-navigate]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      router.navigate(el.dataset.navigate);
      window.scrollTo(0, 0);
    });
  });

  // Scroll reveal
  setupScrollReveal(container);
}
