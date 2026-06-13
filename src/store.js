// ============================================
// THALAMUS — Global State Store
// ============================================

function createStore(initialState) {
  let state = JSON.parse(JSON.stringify(initialState));
  const listeners = new Map();

  // Load cart from localStorage
  try {
    const saved = localStorage.getItem('thalamus_cart');
    if (saved) {
      state.cart = JSON.parse(saved);
    }
  } catch (e) { /* ignore */ }

  function getState() {
    return state;
  }

  function setState(updater) {
    const prev = { ...state };
    if (typeof updater === 'function') {
      state = { ...state, ...updater(state) };
    } else {
      state = { ...state, ...updater };
    }
    
    // Persist cart
    if (prev.cart !== state.cart) {
      try {
        localStorage.setItem('thalamus_cart', JSON.stringify(state.cart));
      } catch (e) { /* ignore */ }
    }

    // Notify listeners
    listeners.forEach((callbacks) => {
      callbacks.forEach(cb => cb(state, prev));
    });
  }

  function subscribe(key, callback) {
    if (!listeners.has(key)) {
      listeners.set(key, new Set());
    }
    listeners.get(key).add(callback);
    return () => listeners.get(key).delete(callback);
  }

  // Cart operations
  function addToCart(item) {
    setState(s => ({
      cart: [...s.cart, {
        ...item,
        cartId: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        quantity: item.quantity || 1
      }]
    }));
  }

  function removeFromCart(cartId) {
    setState(s => ({
      cart: s.cart.filter(item => item.cartId !== cartId)
    }));
  }

  function updateCartItemQty(cartId, quantity) {
    if (quantity < 1) return removeFromCart(cartId);
    setState(s => ({
      cart: s.cart.map(item =>
        item.cartId === cartId ? { ...item, quantity } : item
      )
    }));
  }

  function clearCart() {
    setState({ cart: [] });
  }

  function getCartTotal() {
    return state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  function getCartCount() {
    return state.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  return {
    getState,
    setState,
    subscribe,
    addToCart,
    removeFromCart,
    updateCartItemQty,
    clearCart,
    getCartTotal,
    getCartCount
  };
}

export const store = createStore({
  cart: [],
  currentCustomization: null,
  toasts: []
});
