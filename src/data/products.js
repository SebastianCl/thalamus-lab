// ============================================
// THALAMUS — Product Definitions
// ============================================

// SVG garment outlines for the customizer
export const garmentSVGs = {
  tank: {
    front: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M90 60 C90 60 100 40 150 40 C200 40 210 60 210 60 L230 80 L220 100 L200 85 L200 350 C200 360 195 365 185 365 L115 365 C105 365 100 360 100 350 L100 85 L80 100 L70 80 Z" stroke="currentColor" stroke-width="2" fill="GARMENT_COLOR"/>
      <path d="M120 40 C120 30 135 20 150 20 C165 20 180 30 180 40" stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>`,
    back: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M90 60 C90 60 100 40 150 40 C200 40 210 60 210 60 L230 80 L220 100 L200 85 L200 350 C200 360 195 365 185 365 L115 365 C105 365 100 360 100 350 L100 85 L80 100 L70 80 Z" stroke="currentColor" stroke-width="2" fill="GARMENT_COLOR"/>
      <path d="M130 40 C130 35 140 25 150 25 C160 25 170 35 170 40" stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>`,
    printArea: { x: 110, y: 90, width: 80, height: 120 }
  },
  crew: {
    front: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M85 70 C85 70 95 50 150 50 C205 50 215 70 215 70 L260 95 L245 140 L205 110 L205 350 C205 360 200 365 190 365 L110 365 C100 365 95 360 95 350 L95 110 L55 140 L40 95 Z" stroke="currentColor" stroke-width="2" fill="GARMENT_COLOR"/>
      <path d="M125 50 C125 40 135 32 150 32 C165 32 175 40 175 50" stroke="currentColor" stroke-width="2" fill="none"/>
      <ellipse cx="150" cy="52" rx="18" ry="10" stroke="currentColor" stroke-width="2" fill="GARMENT_COLOR"/>
    </svg>`,
    back: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M85 70 C85 70 95 50 150 50 C205 50 215 70 215 70 L260 95 L245 140 L205 110 L205 350 C205 360 200 365 190 365 L110 365 C100 365 95 360 95 350 L95 110 L55 140 L40 95 Z" stroke="currentColor" stroke-width="2" fill="GARMENT_COLOR"/>
      <path d="M130 50 C130 42 138 36 150 36 C162 36 170 42 170 50" stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>`,
    printArea: { x: 105, y: 100, width: 90, height: 130 }
  },
  vneck: {
    front: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M85 70 C85 70 95 50 150 50 C205 50 215 70 215 70 L260 95 L245 140 L205 110 L205 350 C205 360 200 365 190 365 L110 365 C100 365 95 360 95 350 L95 110 L55 140 L40 95 Z" stroke="currentColor" stroke-width="2" fill="GARMENT_COLOR"/>
      <path d="M125 50 L150 90 L175 50" stroke="currentColor" stroke-width="2" fill="GARMENT_COLOR"/>
    </svg>`,
    back: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M85 70 C85 70 95 50 150 50 C205 50 215 70 215 70 L260 95 L245 140 L205 110 L205 350 C205 360 200 365 190 365 L110 365 C100 365 95 360 95 350 L95 110 L55 140 L40 95 Z" stroke="currentColor" stroke-width="2" fill="GARMENT_COLOR"/>
      <path d="M130 50 C130 42 138 36 150 36 C162 36 170 42 170 50" stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>`,
    printArea: { x: 105, y: 100, width: 90, height: 130 }
  }
};

export const garmentMockups = {
  tank: {
    front: './images/customizer-tank-front.png',
    back: './images/customizer-tank-back.png',
    printArea: {
      front: { x: 155, y: 160, width: 190, height: 280 },
      back: { x: 155, y: 150, width: 190, height: 290 }
    }
  },
  crew: {
    front: './images/customizer-crew-front.png',
    back: './images/customizer-crew-back.png',
    printArea: {
      front: { x: 150, y: 150, width: 200, height: 290 },
      back: { x: 150, y: 130, width: 200, height: 310 }
    }
  },
  vneck: {
    front: './images/customizer-vneck-front.png',
    back: './images/customizer-vneck-back.png',
    printArea: {
      front: { x: 150, y: 170, width: 200, height: 270 },
      back: { x: 150, y: 130, width: 200, height: 310 }
    }
  }
};


export const garmentColors = [
  { id: 'white', name: 'Blanco', hex: '#FFFFFF' },
  { id: 'black', name: 'Negro', hex: '#1a1a1a' },
  { id: 'gray', name: 'Gris', hex: '#808080' },
  { id: 'navy', name: 'Azul Marino', hex: '#1e3a5f' },
  { id: 'red', name: 'Rojo', hex: '#c0392b' },
  { id: 'green', name: 'Verde', hex: '#27ae60' },
  { id: 'pink', name: 'Rosa', hex: '#ff69b4' },
  { id: 'yellow', name: 'Amarillo', hex: '#f1c40f' },
];

export const products = [
  {
    id: 'tank-1',
    type: 'tank',
    typeName: 'Camisilla',
    name: 'Camisilla Essential',
    description: 'Camisilla de algodón premium, perfecta para el día a día. Personalízala con tu diseño único.',
    price: 45000,
    featured: true,
    popular: true
  },
  {
    id: 'tank-2',
    type: 'tank',
    typeName: 'Camisilla',
    name: 'Camisilla Sport',
    description: 'Camisilla deportiva de tela transpirable con tecnología dry-fit.',
    price: 55000,
    featured: false,
    popular: true
  },
  {
    id: 'crew-1',
    type: 'crew',
    typeName: 'Cuello Redondo',
    name: 'Crew Classic',
    description: 'Camiseta clásica de cuello redondo. Algodón 100% peinado de alta calidad.',
    price: 55000,
    featured: true,
    popular: true
  },
  {
    id: 'crew-2',
    type: 'crew',
    typeName: 'Cuello Redondo',
    name: 'Crew Oversize',
    description: 'Corte oversize moderno con caída perfecta. La favorita del streetwear.',
    price: 65000,
    featured: true,
    popular: false
  },
  {
    id: 'crew-3',
    type: 'crew',
    typeName: 'Cuello Redondo',
    name: 'Crew Premium',
    description: 'Algodón orgánico de primera calidad con acabado suave al tacto.',
    price: 75000,
    featured: false,
    popular: true
  },
  {
    id: 'vneck-1',
    type: 'vneck',
    typeName: 'Cuello V',
    name: 'V-Neck Slim',
    description: 'Camiseta de cuello V con corte slim fit. Elegante y versátil.',
    price: 55000,
    featured: true,
    popular: false
  },
  {
    id: 'vneck-2',
    type: 'vneck',
    typeName: 'Cuello V',
    name: 'V-Neck Relaxed',
    description: 'Corte relajado con cuello V profundo. Comodidad total.',
    price: 60000,
    featured: false,
    popular: true
  }
];

export function getProduct(id) {
  return products.find(p => p.id === id);
}

export function getProductsByType(type) {
  if (!type || type === 'all') return products;
  return products.filter(p => p.type === type);
}

export function getFeaturedProducts() {
  return products.filter(p => p.featured);
}
