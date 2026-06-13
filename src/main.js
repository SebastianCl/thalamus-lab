// ============================================
// THALAMUS — Application Entry Point
// ============================================

// Styles
import './styles/index.css';
import './styles/components.css';
import './styles/animations.css';
import './styles/pages.css';

// Core
import { router } from './router.js';
import { store } from './store.js';

// Components
import { renderNavbar, updateActiveLink } from './components/Navbar.js';
import { renderFooter } from './components/Footer.js';

// Pages
import { renderHome } from './pages/Home.js';
import { renderCatalog } from './pages/Catalog.js';
import { renderCustomizer, destroyCustomizer } from './pages/Customizer.js';
import { renderCart } from './pages/Cart.js';
import { renderCheckout } from './pages/Checkout.js';

// ============================================
// App Setup
// ============================================

const app = document.getElementById('app');

// Render persistent layout
const navbar = renderNavbar();
const pageContent = document.createElement('main');
pageContent.className = 'page-content';
pageContent.id = 'page-content';
const footer = renderFooter();

app.appendChild(navbar);
app.appendChild(pageContent);
app.appendChild(footer);

// ============================================
// Routes
// ============================================

router
  .add('/', () => {
    destroyCustomizer();
    renderHome(pageContent);
    window.scrollTo(0, 0);
  })
  .add('/catalog', () => {
    destroyCustomizer();
    renderCatalog(pageContent);
    window.scrollTo(0, 0);
  })
  .add('/customize/:id', (params) => {
    renderCustomizer(pageContent, params);
    window.scrollTo(0, 0);
  })
  .add('/cart', () => {
    destroyCustomizer();
    renderCart(pageContent);
    window.scrollTo(0, 0);
  })
  .add('/checkout', () => {
    destroyCustomizer();
    renderCheckout(pageContent);
    window.scrollTo(0, 0);
  });

// Update navbar active link on navigate
router.onNavigate = () => {
  updateActiveLink();
};

// Start the router
router.start();

// ============================================
// Global Keyboard Shortcut
// ============================================

document.addEventListener('keydown', (e) => {
  // ESC to deselect in customizer
  if (e.key === 'Escape') {
    const modal = document.getElementById('modal-backdrop');
    if (modal) modal.click();
  }
});

console.log(
  '%c🧠⚡ THALAMUS %c— Diseña Tu Propia Ropa',
  'background: linear-gradient(135deg, #ff69b4, #ffd700); color: #000; padding: 8px 12px; border-radius: 4px 0 0 4px; font-weight: bold; font-size: 14px;',
  'background: #141414; color: #f0f0f0; padding: 8px 12px; border-radius: 0 4px 4px 0; font-size: 14px;'
);
