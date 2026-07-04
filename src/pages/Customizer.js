// ============================================
// THALAMUS — Garment Customizer Page
// ============================================

import { router } from '../router.js';
import { store } from '../store.js';
import { getProduct, garmentMockups, garmentColors, products } from '../data/products.js';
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
          <!-- The realistic HTML/CSS garment preview layer -->
          <div class="garment-preview" id="garment-preview">
            <div class="garment-preview__color" id="garment-color-layer"></div>
            <div class="garment-preview__texture" id="garment-texture-layer"></div>
          </div>
          <!-- Fabric.js Canvas positioned absolute on top -->
          <div class="customizer__canvas-overlay">
            <canvas id="customizer-canvas"></canvas>
          </div>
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

const transparencyCache = new Map();

async function processImageTransparency(src) {
  if (transparencyCache.has(src)) {
    return transparencyCache.get(src);
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;
        const width = canvas.width;
        const height = canvas.height;

        const visited = new Uint8Array(width * height);
        const queue = [];

        function pushPixel(x, y) {
          const idx = y * width + x;
          if (x >= 0 && x < width && y >= 0 && y < height && !visited[idx]) {
            visited[idx] = 1;
            queue.push(idx);
          }
        }

        // Push borders
        for (let x = 0; x < width; x++) {
          pushPixel(x, 0);
          pushPixel(x, height - 1);
        }
        for (let y = 0; y < height; y++) {
          pushPixel(0, y);
          pushPixel(width - 1, y);
        }

        const refR = 0;
        const refG = 0;
        const refB = 0;
        const tolerance = 30; // Tolerance for black background artifacts

        let head = 0;
        while (head < queue.length) {
          const idx = queue[head++];
          const x = idx % width;
          const y = Math.floor(idx / width);

          const rIdx = idx * 4;
          const r = data[rIdx];
          const g = data[rIdx + 1];
          const b = data[rIdx + 2];

          const diff = Math.max(Math.abs(r - refR), Math.abs(g - refG), Math.abs(b - refB));

          if (diff <= tolerance) {
            data[rIdx + 3] = 0; // Transparent
            pushPixel(x + 1, y);
            pushPixel(x - 1, y);
            pushPixel(x, y + 1);
            pushPixel(x, y - 1);
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const dataUrl = canvas.toDataURL('image/png');
        transparencyCache.set(src, dataUrl);
        resolve(dataUrl);
      } catch (e) {
        console.error('Transparency processing error:', e);
        resolve(src);
      }
    };
    img.onerror = () => {
      resolve(src);
    };
  });
}

async function generateThumbnail() {
  if (!fabricCanvas) return '';

  return new Promise((resolve) => {
    try {
      const mockupInfo = garmentMockups[selectedGarmentType];
      const mockupSrc = currentView === 'front' ? mockupInfo.front : mockupInfo.back;
      const transparentUrl = transparencyCache.get(mockupSrc) || mockupSrc;

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = transparentUrl;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 500;
        canvas.height = 600;
        const ctx = canvas.getContext('2d');

        // Draw t-shirt shape
        ctx.drawImage(img, 0, 0, 500, 600);

        // Color shape (source-atop)
        ctx.globalCompositeOperation = 'source-atop';
        ctx.fillStyle = selectedColor.hex;
        ctx.fillRect(0, 0, 500, 600);

        // Blend folds and shadows (multiply)
        ctx.globalCompositeOperation = 'multiply';
        ctx.drawImage(img, 0, 0, 500, 600);

        // Draw design (source-over)
        ctx.globalCompositeOperation = 'source-over';

        // Hide guide box
        const guide = fabricCanvas.getObjects().find(obj => obj.isGuide);
        if (guide) guide.set({ opacity: 0 });
        fabricCanvas.renderAll();

        const fabricCanvasEl = fabricCanvas.lowerCanvasEl;
        ctx.drawImage(fabricCanvasEl, 0, 0, 500, 600);

        if (guide) guide.set({ opacity: 1 });
        fabricCanvas.renderAll();

        resolve(canvas.toDataURL('image/png', 0.8));
      };
      img.onerror = () => {
        resolve(fabricCanvas.toDataURL({ format: 'png', quality: 0.6 }));
      };
    } catch (e) {
      console.error('Thumbnail generation error:', e);
      resolve('');
    }
  });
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
      backgroundColor: 'transparent', // Transparent to see background layers
      selection: true,
      preserveObjectStacking: true
    });

    drawGarment();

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
  fabricCanvas.backgroundColor = 'transparent';

  const mockupInfo = garmentMockups[selectedGarmentType];
  const mockupSrc = currentView === 'front' ? mockupInfo.front : mockupInfo.back;
  const printArea = currentView === 'front' ? mockupInfo.printArea.front : mockupInfo.printArea.back;

  try {
    const transparentUrl = await processImageTransparency(mockupSrc);

    // Update HTML/CSS preview layers
    const colorLayer = document.getElementById('garment-color-layer');
    const textureLayer = document.getElementById('garment-texture-layer');

    if (colorLayer && textureLayer) {
      colorLayer.style.backgroundColor = selectedColor.hex;
      colorLayer.style.maskImage = `url("${transparentUrl}")`;
      colorLayer.style.webkitMaskImage = `url("${transparentUrl}")`;
      textureLayer.style.backgroundImage = `url("${transparentUrl}")`;
    }

    // Re-add user objects
    userObjects.forEach(obj => {
      fabricCanvas.add(obj);
    });

    // Draw print area guide (dashed rectangle)
    const rect = new fabric.Rect({
      left: printArea.x,
      top: printArea.y,
      width: printArea.width,
      height: printArea.height,
      fill: 'transparent',
      stroke: 'rgba(255, 105, 180, 0.4)',
      strokeWidth: 1.5,
      strokeDashArray: [5, 5],
      selectable: false,
      evented: false,
      isGuide: true
    });

    fabricCanvas.add(rect);
    fabricCanvas.sendObjectToBack(rect);
    fabricCanvas.renderAll();

  } catch (err) {
    console.error('Error drawing realistic garment preview:', err);
  }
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
  container.querySelector('#add-to-cart-btn').addEventListener('click', async () => {
    showToast('Generando vista previa...', 'info');

    // Capture canvas as combined realistic thumbnail
    const thumbnail = await generateThumbnail();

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
