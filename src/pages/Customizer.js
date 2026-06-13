// ============================================
// THALAMUS — Garment Customizer Page
// ============================================

import { router } from '../router.js';
import { store } from '../store.js';
import { getProduct, garmentSVGs, garmentColors, products } from '../data/products.js';
import { designs, designCategories, getDesignsByCategory } from '../data/designs.js';
import { formatPrice } from '../utils/helpers.js';
import { showToast } from '../components/Toast.js';

let fabricCanvas = null;
let fabricModule = null; // Store reference to fabric module
let currentView = 'front';
let selectedGarmentType = 'crew';
let selectedColor = garmentColors[0];
let currentProduct = null;

const CANVAS_WIDTH = 500;
const CANVAS_HEIGHT = 600;

export function renderCustomizer(container, params = {}) {
  // Determine the product
  const productId = params.id || 'crew-1';
  currentProduct = getProduct(productId) || products[0];
  selectedGarmentType = currentProduct.type;

  container.innerHTML = `
    <div class="customizer page-enter">
      <!-- LEFT: Canvas Preview -->
      <div class="customizer__preview">
        <div class="customizer__canvas-wrap" id="canvas-wrap">
          <canvas id="customizer-canvas"></canvas>
        </div>
        <div class="customizer__view-toggles">
          <button class="btn btn--sm btn--primary" id="view-front">Vista Frontal</button>
          <button class="btn btn--sm btn--secondary" id="view-back">Vista Trasera</button>
        </div>
      </div>

      <!-- RIGHT: Controls -->
      <div class="customizer__controls">
        <!-- Garment Selection -->
        <div class="customizer__panel">
          <h3 class="customizer__panel-title">👕 Prenda</h3>
          <div class="customizer__garment-options" id="garment-options">
            <div class="customizer__garment-option ${selectedGarmentType === 'tank' ? 'active' : ''}" data-garment="tank">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M16 10c0 0 2-4 8-4s8 4 8 4l4 4-2 4-4-3v25h-12v-25l-4 3-2-4z"/>
              </svg>
              <span>Camisilla</span>
            </div>
            <div class="customizer__garment-option ${selectedGarmentType === 'crew' ? 'active' : ''}" data-garment="crew">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M14 12c0 0 3-4 10-4s10 4 10 4l8 4-3 8-6-4v22h-18v-22l-6 4-3-8z"/>
                <ellipse cx="24" cy="10" rx="4" ry="2"/>
              </svg>
              <span>Cuello Redondo</span>
            </div>
            <div class="customizer__garment-option ${selectedGarmentType === 'vneck' ? 'active' : ''}" data-garment="vneck">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M14 12c0 0 3-4 10-4s10 4 10 4l8 4-3 8-6-4v22h-18v-22l-6 4-3-8z"/>
                <path d="M20 8l4 8 4-8"/>
              </svg>
              <span>Cuello V</span>
            </div>
          </div>
        </div>

        <!-- Color Selection -->
        <div class="customizer__panel">
          <h3 class="customizer__panel-title">🎨 Color Base</h3>
          <div class="customizer__colors" id="color-options"></div>
        </div>

        <!-- Tabs for designs and custom -->
        <div class="customizer__panel">
          <div class="tabs" id="design-tabs">
            <button class="tab active" data-tab="designs">Diseños</button>
            <button class="tab" data-tab="text">Texto</button>
            <button class="tab" data-tab="upload">Imagen</button>
          </div>
          
          <!-- Designs Tab -->
          <div class="tab-content" id="tab-designs" style="margin-top: var(--space-5);">
            <div id="design-categories" style="display: flex; gap: var(--space-2); margin-bottom: var(--space-4); flex-wrap: wrap;"></div>
            <div class="customizer__designs-grid" id="designs-grid"></div>
          </div>

          <!-- Text Tab -->
          <div class="tab-content" id="tab-text" style="margin-top: var(--space-5); display: none;">
            <div class="customizer__text-controls">
              <input type="text" class="input" placeholder="Escribe tu texto aquí..." id="custom-text-input" maxlength="50" />
              <select class="customizer__font-select" id="font-select">
                <option value="Arial" style="font-family: Arial;">Arial</option>
                <option value="Impact" style="font-family: Impact;">Impact</option>
                <option value="Georgia" style="font-family: Georgia;">Georgia</option>
                <option value="Courier New" style="font-family: Courier New;">Courier New</option>
                <option value="Outfit" style="font-family: Outfit;">Outfit</option>
                <option value="Space Grotesk" style="font-family: Space Grotesk;">Space Grotesk</option>
              </select>
              <div style="display: flex; gap: var(--space-3); align-items: center;">
                <label style="font-size: var(--text-sm); color: var(--color-text-secondary); white-space: nowrap;">Color:</label>
                <input type="color" id="text-color" value="#ff69b4" style="width: 40px; height: 36px; border: none; cursor: pointer; border-radius: var(--radius-sm); background: transparent;" />
                <label style="font-size: var(--text-sm); color: var(--color-text-secondary); white-space: nowrap;">Tamaño:</label>
                <input type="range" id="text-size" min="12" max="72" value="32" style="flex: 1;" />
              </div>
              <button class="btn btn--primary btn--sm" id="add-text-btn">
                ✏️ Agregar Texto
              </button>
            </div>
          </div>

          <!-- Upload Tab -->
          <div class="tab-content" id="tab-upload" style="margin-top: var(--space-5); display: none;">
            <div style="border: 2px dashed var(--color-border); border-radius: var(--radius-lg); padding: var(--space-8); text-align: center; cursor: pointer; transition: all var(--transition-fast);" id="upload-dropzone">
              <div style="font-size: 40px; margin-bottom: var(--space-3);">📁</div>
              <p style="font-size: var(--text-sm); color: var(--color-text-secondary); margin-bottom: var(--space-2);">Arrastra una imagen aquí o haz clic</p>
              <p style="font-size: var(--text-xs); color: var(--color-text-muted);">PNG, JPG, SVG — Máx 5MB</p>
              <input type="file" id="upload-input" accept="image/*" style="display: none;" />
            </div>
          </div>
        </div>

        <!-- Element Controls (shown when element is selected) -->
        <div class="customizer__panel" id="element-controls" style="display: none;">
          <h3 class="customizer__panel-title">🔧 Elemento Seleccionado</h3>
          <div style="display: flex; gap: var(--space-2); flex-wrap: wrap;">
            <button class="btn btn--ghost btn--sm" id="bring-front">↑ Al Frente</button>
            <button class="btn btn--ghost btn--sm" id="send-back">↓ Al Fondo</button>
            <button class="btn btn--ghost btn--sm" id="duplicate-el">📋 Duplicar</button>
            <button class="btn btn--ghost btn--sm" style="color: var(--color-danger);" id="delete-el">🗑️ Eliminar</button>
          </div>
        </div>

        <!-- Add to Cart Bar -->
        <div class="customizer__add-bar">
          <div class="customizer__price">
            <span class="customizer__price-label">Precio</span>
            <span class="customizer__price-value" id="customizer-price">${formatPrice(currentProduct.price)}</span>
          </div>
          <button class="btn btn--primary btn--lg" id="add-to-cart-btn">
            🛒 Agregar al Carrito
          </button>
        </div>
      </div>
    </div>
  `;

  // Initialize everything
  initColors(container);
  initGarmentOptions(container);
  initTabs(container);
  initDesigns(container);
  initTextControls(container);
  initUpload(container);
  initViewToggles(container);
  initElementControls(container);
  initAddToCart(container);

  // Initialize Fabric.js canvas
  initCanvas();
}

async function loadFabric() {
  if (fabricModule) return fabricModule;
  fabricModule = await import('fabric');
  return fabricModule;
}

async function initCanvas() {
  try {
    const fabric = await loadFabric();
    const FabricCanvas = fabric.Canvas;

    if (!FabricCanvas) {
      console.error('Fabric.js Canvas not found. Available exports:', Object.keys(fabric));
      return;
    }

    const canvasEl = document.getElementById('customizer-canvas');
    if (!canvasEl) return;

    canvasEl.width = CANVAS_WIDTH;
    canvasEl.height = CANVAS_HEIGHT;

    fabricCanvas = new FabricCanvas('customizer-canvas', {
      width: CANVAS_WIDTH,
      height: CANVAS_HEIGHT,
      backgroundColor: '#c0c0c0',
      selection: true,
      preserveObjectStacking: true
    });

    drawGarment();

    // Show/hide element controls when object is selected
    fabricCanvas.on('selection:created', () => toggleElementControls(true));
    fabricCanvas.on('selection:updated', () => toggleElementControls(true));
    fabricCanvas.on('selection:cleared', () => toggleElementControls(false));

  } catch (err) {
    console.error('Failed to load Fabric.js:', err);
    const wrap = document.getElementById('canvas-wrap');
    if (wrap) {
      wrap.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: var(--color-text-muted);">
          <p style="font-size: 48px; margin-bottom: 1rem;">🎨</p>
          <p>Editor de diseño</p>
          <p style="font-size: 0.8rem; margin-top: 0.5rem;">Error al cargar el editor</p>
        </div>
      `;
    }
  }
}

async function drawGarment() {
  if (!fabricCanvas) return;

  const fabric = await loadFabric();

  // Save user objects before clearing
  const userObjects = fabricCanvas.getObjects().filter(obj => obj.isUserObject);
  fabricCanvas.clear();
  fabricCanvas.backgroundColor = '#c0c0c0';

  // Get garment SVG — add explicit width/height for proper rendering
  const garment = garmentSVGs[selectedGarmentType];
  let svgString = (currentView === 'front' ? garment.front : garment.back)
    .replace(/GARMENT_COLOR/g, selectedColor.hex);
  // Ensure SVG has explicit dimensions for the blob
  svgString = svgString.replace('<svg ', '<svg width="300" height="400" ');

  // Create garment image from SVG blob
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(svgBlob);

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    fabricCanvas.backgroundColor = '#c0c0c0';

    // Create fabric image for the garment
    const fabricImg = new fabric.FabricImage(img, {
      left: CANVAS_WIDTH / 2,
      top: CANVAS_HEIGHT / 2,
      originX: 'center',
      originY: 'center',
      scaleX: (CANVAS_WIDTH * 0.85) / img.naturalWidth,
      scaleY: (CANVAS_HEIGHT * 0.85) / img.naturalHeight,
      selectable: false,
      evented: false,
      isGarment: true,
      shadow: new fabric.Shadow({ color: 'rgba(0,0,0,0.15)', blur: 15, offsetX: 3, offsetY: 3 })
    });

    fabricCanvas.add(fabricImg);
    fabricCanvas.sendObjectToBack(fabricImg);

    // Re-add user objects
    userObjects.forEach(obj => {
      fabricCanvas.add(obj);
    });

    // Draw print area guide (dashed rectangle)
    const printArea = garment.printArea;
    const sx = (CANVAS_WIDTH * 0.85) / 300;
    const sy = (CANVAS_HEIGHT * 0.85) / 400;
    const ox = (CANVAS_WIDTH - CANVAS_WIDTH * 0.85) / 2;
    const oy = (CANVAS_HEIGHT - CANVAS_HEIGHT * 0.85) / 2;

    const rect = new fabric.Rect({
      left: ox + printArea.x * sx,
      top: oy + printArea.y * sy,
      width: printArea.width * sx,
      height: printArea.height * sy,
      fill: 'transparent',
      stroke: 'rgba(255, 105, 180, 0.3)',
      strokeWidth: 1,
      strokeDashArray: [5, 5],
      selectable: false,
      evented: false,
      isGuide: true
    });

    fabricCanvas.add(rect);
    fabricCanvas.sendObjectToBack(rect);
    fabricCanvas.sendObjectToBack(fabricImg);
    fabricCanvas.renderAll();

    URL.revokeObjectURL(url);
  };
  img.onerror = (err) => {
    console.error('Failed to load garment SVG:', err);
    // Fallback: just render a colored rectangle as garment
    const rectBg = new fabric.Rect({
      left: CANVAS_WIDTH * 0.1,
      top: CANVAS_HEIGHT * 0.05,
      width: CANVAS_WIDTH * 0.8,
      height: CANVAS_HEIGHT * 0.9,
      fill: selectedColor.hex,
      stroke: '#999',
      strokeWidth: 2,
      rx: 20,
      ry: 20,
      selectable: false,
      evented: false,
      isGarment: true
    });
    fabricCanvas.add(rectBg);
    fabricCanvas.sendObjectToBack(rectBg);

    // Re-add user objects
    userObjects.forEach(obj => {
      fabricCanvas.add(obj);
    });
    fabricCanvas.renderAll();
  };
  img.src = url;
}

function initColors(container) {
  const colorsEl = container.querySelector('#color-options');
  garmentColors.forEach(color => {
    const swatch = document.createElement('div');
    swatch.className = `color-swatch ${color.id === selectedColor.id ? 'active' : ''}`;
    swatch.style.background = color.hex;
    if (color.hex === '#FFFFFF') {
      swatch.style.border = '2px solid var(--color-border)';
    }
    swatch.title = color.name;
    swatch.addEventListener('click', () => {
      selectedColor = color;
      colorsEl.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');
      drawGarment();
    });
    colorsEl.appendChild(swatch);
  });
}

function initGarmentOptions(container) {
  container.querySelectorAll('.customizer__garment-option').forEach(opt => {
    opt.addEventListener('click', () => {
      selectedGarmentType = opt.dataset.garment;
      // Update product
      const matchingProduct = products.find(p => p.type === selectedGarmentType);
      if (matchingProduct) {
        currentProduct = matchingProduct;
        const priceEl = container.querySelector('#customizer-price');
        if (priceEl) priceEl.textContent = formatPrice(currentProduct.price);
      }
      container.querySelectorAll('.customizer__garment-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      drawGarment();
    });
  });
}

function initTabs(container) {
  const tabs = container.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const tabId = tab.dataset.tab;
      container.querySelectorAll('.tab-content').forEach(tc => tc.style.display = 'none');
      container.querySelector(`#tab-${tabId}`).style.display = 'block';
    });
  });
}

function initDesigns(container) {
  let currentCategory = 'official';

  const categoriesEl = container.querySelector('#design-categories');
  designCategories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `catalog-filter ${cat.id === currentCategory ? 'active' : ''}`;
    btn.textContent = `${cat.icon} ${cat.name}`;
    btn.style.fontSize = 'var(--text-xs)';
    btn.addEventListener('click', () => {
      currentCategory = cat.id;
      categoriesEl.querySelectorAll('.catalog-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderDesigns();
    });
    categoriesEl.appendChild(btn);
  });

  function renderDesigns() {
    const grid = container.querySelector('#designs-grid');
    grid.innerHTML = '';
    const items = getDesignsByCategory(currentCategory);
    items.forEach(design => {
      const item = document.createElement('div');
      item.className = 'customizer__design-item';
      item.title = design.name;
      item.innerHTML = design.emoji;
      item.addEventListener('click', () => applyDesign(design));
      grid.appendChild(item);
    });
  }

  renderDesigns();
}

async function applyDesign(design) {
  if (!fabricCanvas) return;

  try {
    const fabric = await loadFabric();

    // Create SVG from design
    const svgBlob = new Blob([design.svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const fabricImg = new fabric.FabricImage(img, {
        left: CANVAS_WIDTH / 2,
        top: CANVAS_HEIGHT / 2 - 20,
        originX: 'center',
        originY: 'center',
        scaleX: 0.6,
        scaleY: 0.6,
        isUserObject: true
      });

      fabricCanvas.add(fabricImg);
      fabricCanvas.setActiveObject(fabricImg);
      fabricCanvas.renderAll();
      URL.revokeObjectURL(url);

      showToast(`Diseño "${design.name}" aplicado`, 'success');
    };
    img.src = url;
  } catch (err) {
    console.error('Error applying design:', err);
  }
}

async function initTextControls(container) {
  const addBtn = container.querySelector('#add-text-btn');
  addBtn.addEventListener('click', async () => {
    const text = container.querySelector('#custom-text-input').value.trim();
    if (!text) {
      showToast('Escribe un texto primero', 'info');
      return;
    }

    try {
      const fabric = await loadFabric();
      const FabricText = fabric.IText || fabric.Textbox;

      const fontFamily = container.querySelector('#font-select').value;
      const color = container.querySelector('#text-color').value;
      const size = parseInt(container.querySelector('#text-size').value);

      const textObj = new FabricText(text, {
        left: CANVAS_WIDTH / 2,
        top: CANVAS_HEIGHT / 2,
        originX: 'center',
        originY: 'center',
        fontFamily: fontFamily,
        fontSize: size,
        fill: color,
        isUserObject: true,
        editable: true
      });

      fabricCanvas.add(textObj);
      fabricCanvas.setActiveObject(textObj);
      fabricCanvas.renderAll();

      container.querySelector('#custom-text-input').value = '';
      showToast('Texto agregado', 'success');
    } catch (err) {
      console.error('Error adding text:', err);
    }
  });
}

function initUpload(container) {
  const dropzone = container.querySelector('#upload-dropzone');
  const input = container.querySelector('#upload-input');

  dropzone.addEventListener('click', () => input.click());

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.style.borderColor = 'var(--color-primary)';
    dropzone.style.background = 'rgba(255, 105, 180, 0.05)';
  });

  dropzone.addEventListener('dragleave', () => {
    dropzone.style.borderColor = 'var(--color-border)';
    dropzone.style.background = 'transparent';
  });

  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.style.borderColor = 'var(--color-border)';
    dropzone.style.background = 'transparent';
    const file = e.dataTransfer.files[0];
    if (file) handleImageUpload(file);
  });

  input.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleImageUpload(file);
  });
}

async function handleImageUpload(file) {
  if (!file.type.startsWith('image/')) {
    showToast('Solo se permiten imágenes', 'error');
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    showToast('La imagen no puede superar 5MB', 'error');
    return;
  }

  if (!fabricCanvas) return;

  const reader = new FileReader();
  reader.onload = async (e) => {
    try {
      const fabric = await loadFabric();
      const img = new Image();
      img.onload = () => {
        const maxSize = 200;
        let scale = 1;
        if (img.width > maxSize || img.height > maxSize) {
          scale = maxSize / Math.max(img.width, img.height);
        }

        const fabricImg = new fabric.FabricImage(img, {
          left: CANVAS_WIDTH / 2,
          top: CANVAS_HEIGHT / 2 - 20,
          originX: 'center',
          originY: 'center',
          scaleX: scale,
          scaleY: scale,
          isUserObject: true
        });

        fabricCanvas.add(fabricImg);
        fabricCanvas.setActiveObject(fabricImg);
        fabricCanvas.renderAll();
        showToast('Imagen agregada', 'success');
      };
      img.src = e.target.result;
    } catch (err) {
      console.error('Error uploading image:', err);
    }
  };
  reader.readAsDataURL(file);
}

function initViewToggles(container) {
  container.querySelector('#view-front').addEventListener('click', () => {
    currentView = 'front';
    container.querySelector('#view-front').className = 'btn btn--sm btn--primary';
    container.querySelector('#view-back').className = 'btn btn--sm btn--secondary';
    drawGarment();
  });

  container.querySelector('#view-back').addEventListener('click', () => {
    currentView = 'back';
    container.querySelector('#view-back').className = 'btn btn--sm btn--primary';
    container.querySelector('#view-front').className = 'btn btn--sm btn--secondary';
    drawGarment();
  });
}

function toggleElementControls(show) {
  const el = document.getElementById('element-controls');
  if (el) el.style.display = show ? 'block' : 'none';
}

function initElementControls(container) {
  container.querySelector('#bring-front')?.addEventListener('click', () => {
    const active = fabricCanvas?.getActiveObject();
    if (active) {
      fabricCanvas.bringObjectForward(active);
      fabricCanvas.renderAll();
    }
  });

  container.querySelector('#send-back')?.addEventListener('click', () => {
    const active = fabricCanvas?.getActiveObject();
    if (active) {
      fabricCanvas.sendObjectBackwards(active);
      fabricCanvas.renderAll();
    }
  });

  container.querySelector('#duplicate-el')?.addEventListener('click', async () => {
    const active = fabricCanvas?.getActiveObject();
    if (active) {
      const cloned = await active.clone();
      cloned.set({
        left: active.left + 20,
        top: active.top + 20,
        isUserObject: true
      });
      fabricCanvas.add(cloned);
      fabricCanvas.setActiveObject(cloned);
      fabricCanvas.renderAll();
    }
  });

  container.querySelector('#delete-el')?.addEventListener('click', () => {
    const active = fabricCanvas?.getActiveObject();
    if (active && active.isUserObject) {
      fabricCanvas.remove(active);
      fabricCanvas.renderAll();
      showToast('Elemento eliminado', 'info');
    }
  });
}

function initAddToCart(container) {
  container.querySelector('#add-to-cart-btn').addEventListener('click', () => {
    // Capture canvas as thumbnail
    let thumbnail = '';
    if (fabricCanvas) {
      try {
        thumbnail = fabricCanvas.toDataURL({ format: 'png', quality: 0.6, multiplier: 0.5 });
      } catch (e) {
        thumbnail = '';
      }
    }

    const item = {
      productId: currentProduct.id,
      name: currentProduct.name,
      typeName: currentProduct.typeName,
      type: selectedGarmentType,
      color: selectedColor.name,
      colorHex: selectedColor.hex,
      price: currentProduct.price,
      thumbnail: thumbnail,
      designDescription: 'Diseño personalizado'
    };

    store.addToCart(item);
    showToast(`${currentProduct.name} agregado al carrito`, 'success');
  });
}

export function destroyCustomizer() {
  if (fabricCanvas) {
    fabricCanvas.dispose();
    fabricCanvas = null;
  }
}
