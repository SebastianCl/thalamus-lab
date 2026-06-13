// ============================================
// THALAMUS — Catalog Page
// ============================================

import { router } from '../router.js';
import { products, getProductsByType } from '../data/products.js';
import { formatPrice, setupScrollReveal } from '../utils/helpers.js';

const productImages = {
  tank: '/images/product-tank.png',
  crew: '/images/product-crew.png',
  vneck: '/images/product-vneck.png'
};

const filters = [
  { id: 'all', label: 'Todos' },
  { id: 'tank', label: 'Camisilla' },
  { id: 'crew', label: 'Cuello Redondo' },
  { id: 'vneck', label: 'Cuello V' }
];

export function renderCatalog(container) {
  let currentFilter = 'all';
  let currentSort = 'featured';

  container.innerHTML = `
    <section class="section page-enter">
      <div class="container">
        <div class="section-header">
          <span class="section-header__tag">Nuestra Colección</span>
          <h1 class="section-header__title">Catálogo</h1>
          <p class="section-header__desc">Explora todas nuestras prendas y elige la que quieras personalizar.</p>
        </div>

        <div class="catalog-header">
          <div class="catalog-filters" id="catalog-filters"></div>
          <div class="catalog-sort">
            <select id="catalog-sort">
              <option value="featured">Destacados</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
              <option value="name">Nombre A-Z</option>
            </select>
          </div>
        </div>

        <div class="product-grid" id="catalog-grid"></div>
      </div>
    </section>
  `;

  // Render filters
  const filtersContainer = container.querySelector('#catalog-filters');
  filters.forEach(f => {
    const btn = document.createElement('button');
    btn.className = `catalog-filter ${f.id === currentFilter ? 'active' : ''}`;
    btn.textContent = f.label;
    btn.addEventListener('click', () => {
      currentFilter = f.id;
      filtersContainer.querySelectorAll('.catalog-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts();
    });
    filtersContainer.appendChild(btn);
  });

  // Sort handler
  container.querySelector('#catalog-sort').addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderProducts();
  });

  function renderProducts() {
    const grid = container.querySelector('#catalog-grid');
    grid.innerHTML = '';

    let items = getProductsByType(currentFilter);

    // Sort
    switch (currentSort) {
      case 'price-asc':
        items = [...items].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        items = [...items].sort((a, b) => b.price - a.price);
        break;
      case 'name':
        items = [...items].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        items = [...items].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    items.forEach((product, i) => {
      const card = document.createElement('div');
      card.className = 'product-card animate-fade-in-up';
      card.style.animationDelay = `${i * 80}ms`;
      card.innerHTML = `
        <div class="product-card__image-wrap">
          <img src="${productImages[product.type]}" alt="${product.name}" loading="lazy" />
          <div class="product-card__overlay">
            <button class="btn btn--primary">Personalizar</button>
          </div>
        </div>
        <div class="product-card__body">
          <span class="product-card__type">${product.typeName}</span>
          <h3 class="product-card__name">${product.name}</h3>
          <p style="font-size: var(--text-xs); color: var(--color-text-muted); margin-bottom: var(--space-3); line-height: var(--leading-relaxed);">${product.description}</p>
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <span class="product-card__price">${formatPrice(product.price)}</span>
            <span class="badge badge--outline" style="font-size: 10px;">Personalizable</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => {
        router.navigate(`/customize/${product.id}`);
        window.scrollTo(0, 0);
      });
      grid.appendChild(card);
    });
  }

  renderProducts();
}
