// ============================================
// THALAMUS — Pre-made Design Catalog
// ============================================

// Each design is an SVG string that can be applied to the Fabric.js canvas
export const designCategories = [
  { id: 'official', name: 'Oficiales Thalamus', icon: '🧠' },
  { id: 'featured', name: 'Destacados', icon: '⭐' },
  { id: 'popular', name: 'Populares', icon: '🔥' }
];

export const designs = [
  // ---- Official Thalamus ----
  {
    id: 'brain-bolt',
    name: 'Brain Bolt',
    category: 'official',
    emoji: '🧠⚡',
    color: '#ff69b4',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gb1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff69b4"/>
          <stop offset="100%" stop-color="#ffd700"/>
        </linearGradient>
      </defs>
      <circle cx="100" cy="85" r="55" fill="url(#gb1)" opacity="0.9"/>
      <text x="100" y="95" text-anchor="middle" font-size="50" fill="white">🧠</text>
      <polygon points="95,120 85,150 92,150 87,170 105,145 97,145 102,120" fill="#ffd700"/>
      <text x="100" y="195" text-anchor="middle" font-family="monospace" font-size="14" font-weight="bold" fill="#ff69b4">THALAMUS</text>
    </svg>`
  },
  {
    id: 'neural-network',
    name: 'Neural',
    category: 'official',
    emoji: '🔮',
    color: '#9b59b6',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="60" r="8" fill="#ff69b4"/>
      <circle cx="60" cy="100" r="8" fill="#ff69b4"/>
      <circle cx="140" cy="100" r="8" fill="#ff69b4"/>
      <circle cx="80" cy="140" r="8" fill="#ffd700"/>
      <circle cx="120" cy="140" r="8" fill="#ffd700"/>
      <line x1="100" y1="60" x2="60" y2="100" stroke="#ff69b4" stroke-width="1.5" opacity="0.5"/>
      <line x1="100" y1="60" x2="140" y2="100" stroke="#ff69b4" stroke-width="1.5" opacity="0.5"/>
      <line x1="60" y1="100" x2="80" y2="140" stroke="#ffd700" stroke-width="1.5" opacity="0.5"/>
      <line x1="140" y1="100" x2="120" y2="140" stroke="#ffd700" stroke-width="1.5" opacity="0.5"/>
      <line x1="60" y1="100" x2="120" y2="140" stroke="#9b59b6" stroke-width="1" opacity="0.3"/>
      <line x1="140" y1="100" x2="80" y2="140" stroke="#9b59b6" stroke-width="1" opacity="0.3"/>
      <text x="100" y="185" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#ff69b4">THINK DIFFERENT</text>
    </svg>`
  },
  {
    id: 'thalamus-wave',
    name: 'Wave',
    category: 'official',
    emoji: '🌊',
    color: '#3498db',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 100 Q50 60 80 100 Q110 140 140 100 Q170 60 200 100" stroke="#ff69b4" stroke-width="3" fill="none"/>
      <path d="M20 120 Q50 80 80 120 Q110 160 140 120 Q170 80 200 120" stroke="#ffd700" stroke-width="2" fill="none" opacity="0.6"/>
      <path d="M20 80 Q50 40 80 80 Q110 120 140 80 Q170 40 200 80" stroke="#ff69b4" stroke-width="2" fill="none" opacity="0.4"/>
      <text x="100" y="175" text-anchor="middle" font-family="monospace" font-size="16" font-weight="bold" fill="#ffd700">THALAMUS</text>
    </svg>`
  },

  // ---- Featured ----
  {
    id: 'geo-abstract',
    name: 'Geometría',
    category: 'featured',
    emoji: '💎',
    color: '#e74c3c',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <polygon points="100,20 170,70 145,150 55,150 30,70" fill="none" stroke="#ff69b4" stroke-width="2"/>
      <polygon points="100,50 145,80 130,130 70,130 55,80" fill="none" stroke="#ffd700" stroke-width="1.5"/>
      <polygon points="100,75 120,92 112,115 88,115 80,92" fill="none" stroke="#ff69b4" stroke-width="1" opacity="0.5"/>
      <circle cx="100" cy="95" r="5" fill="#ffd700"/>
      <text x="100" y="185" text-anchor="middle" font-family="monospace" font-size="10" fill="#888">SACRED GEOMETRY</text>
    </svg>`
  },
  {
    id: 'urban-glitch',
    name: 'Glitch',
    category: 'featured',
    emoji: '📺',
    color: '#00ff88',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="60" width="140" height="80" fill="none" stroke="#ff69b4" stroke-width="2"/>
      <rect x="33" y="63" width="140" height="80" fill="none" stroke="#00ffff" stroke-width="1" opacity="0.5"/>
      <rect x="27" y="57" width="140" height="80" fill="none" stroke="#ffd700" stroke-width="1" opacity="0.3"/>
      <text x="100" y="108" text-anchor="middle" font-family="monospace" font-size="24" font-weight="bold" fill="#ff69b4">ERROR</text>
      <text x="103" y="108" text-anchor="middle" font-family="monospace" font-size="24" font-weight="bold" fill="#00ffff" opacity="0.4">ERROR</text>
      <line x1="30" y1="85" x2="170" y2="85" stroke="#ffd700" stroke-width="1" opacity="0.3"/>
      <line x1="30" y1="115" x2="170" y2="115" stroke="#ff69b4" stroke-width="1" opacity="0.3"/>
    </svg>`
  },
  {
    id: 'minimal-eye',
    name: 'Visión',
    category: 'featured',
    emoji: '👁️',
    color: '#1abc9c',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="100" rx="70" ry="40" fill="none" stroke="#ff69b4" stroke-width="2"/>
      <circle cx="100" cy="100" r="20" fill="none" stroke="#ffd700" stroke-width="2"/>
      <circle cx="100" cy="100" r="8" fill="#ff69b4"/>
      <circle cx="96" cy="96" r="3" fill="white" opacity="0.8"/>
      <text x="100" y="165" text-anchor="middle" font-family="monospace" font-size="10" fill="#888">SEE BEYOND</text>
    </svg>`
  },

  // ---- Popular ----
  {
    id: 'fire-text',
    name: 'Fuego',
    category: 'popular',
    emoji: '🔥',
    color: '#e67e22',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <text x="100" y="75" text-anchor="middle" font-size="50">🔥</text>
      <text x="100" y="120" text-anchor="middle" font-family="Impact, sans-serif" font-size="28" font-weight="bold" fill="#ffd700">FIRE</text>
      <text x="100" y="145" text-anchor="middle" font-family="monospace" font-size="10" fill="#ff69b4">STARTER</text>
    </svg>`
  },
  {
    id: 'lightning',
    name: 'Rayo',
    category: 'popular',
    emoji: '⚡',
    color: '#f1c40f',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <polygon points="110,20 70,105 100,105 85,180 150,85 115,85 135,20" fill="#ffd700" opacity="0.9"/>
      <polygon points="108,25 73,103 101,103 87,175 147,87 116,87 134,25" fill="none" stroke="#ff69b4" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'abstract-face',
    name: 'Rostro',
    category: 'popular',
    emoji: '🎭',
    color: '#9b59b6',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="90" r="60" fill="none" stroke="#ff69b4" stroke-width="2"/>
      <circle cx="80" cy="78" r="6" fill="#ffd700"/>
      <circle cx="120" cy="78" r="6" fill="#ffd700"/>
      <path d="M78 110 Q100 130 122 110" stroke="#ff69b4" stroke-width="2" fill="none"/>
      <line x1="65" y1="60" x2="85" y2="65" stroke="#ff69b4" stroke-width="2"/>
      <line x1="135" y1="60" x2="115" y2="65" stroke="#ff69b4" stroke-width="2"/>
      <text x="100" y="180" text-anchor="middle" font-family="monospace" font-size="10" fill="#888">EXPRESSION</text>
    </svg>`
  }
];

export function getDesignsByCategory(categoryId) {
  return designs.filter(d => d.category === categoryId);
}

export function getDesign(id) {
  return designs.find(d => d.id === id);
}
