// ============================================
// THALAMUS — Hash-Based SPA Router
// ============================================

export class Router {
  constructor() {
    this.routes = [];
    this.currentRoute = null;
    this.onNavigate = null;
    window.addEventListener('hashchange', () => this._handleRoute());
  }

  add(path, handler) {
    // Convert path pattern to regex: /customize/:id → /customize/([^/]+)
    const paramNames = [];
    const regexStr = path.replace(/:([^/]+)/g, (_, name) => {
      paramNames.push(name);
      return '([^/]+)';
    });
    this.routes.push({
      path,
      regex: new RegExp(`^${regexStr}$`),
      paramNames,
      handler
    });
    return this;
  }

  navigate(path) {
    window.location.hash = path;
  }

  start() {
    this._handleRoute();
  }

  _handleRoute() {
    const hash = window.location.hash.slice(1) || '/';
    
    for (const route of this.routes) {
      const match = hash.match(route.regex);
      if (match) {
        const params = {};
        route.paramNames.forEach((name, i) => {
          params[name] = match[i + 1];
        });
        this.currentRoute = { path: route.path, params, hash };
        if (this.onNavigate) this.onNavigate(this.currentRoute);
        route.handler(params);
        return;
      }
    }

    // Fallback to home
    this.navigate('/');
  }

  getCurrentPath() {
    return window.location.hash.slice(1) || '/';
  }
}

export const router = new Router();
