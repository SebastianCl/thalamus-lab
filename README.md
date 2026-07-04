# 🧠⚡ THALAMUS — Lab

**Thalamus** es una aplicación web interactiva de moda urbana y personalización de ropa en tiempo real. Permite a los usuarios seleccionar diferentes tipos de prendas (camisillas, camisetas de cuello redondo, camisetas en cuello V), cambiar sus colores y personalizarlas agregando textos con tipografías variadas, estampados predefinidos o imágenes cargadas desde su dispositivo. Todo esto a través de un lienzo interactivo potente y fluido gracias a **Fabric.js**.

---

## ✨ Características Principales

*   🎨 **Personalizador Interactivo**:
    *   Lienzo interactivo en tiempo real utilizando **Fabric.js**.
    *   Soporte para múltiples tipos de prendas: Camisilla, Cuello Redondo (Crew Neck) y Cuello en V (V-Neck).
    *   Cambio dinámico de colores de la prenda con paletas seleccionadas.
    *   Vistas de **Frente** y **Espalda** independientes con áreas de impresión delimitadas.
*   🔤 **Herramientas de Texto Avanzadas**:
    *   Selección de fuentes modernas (Outfit, Space Grotesk, Inter).
    *   Formateo de texto (Negrita, Itálica, Alineación).
    *   Cambio de colores de texto dinámico.
*   🖼️ **Estampados y Diseños**:
    *   Catálogo integrado de diseños oficiales de **Thalamus**, diseños destacados y populares.
    *   Carga de imágenes propias en formato PNG/JPG para colocar sobre la prenda.
*   🛒 **Flujo de Compra Completo**:
    *   **Catálogo**: Galería de productos destacados y personalizables.
    *   **Carrito**: Detalle de los artículos personalizados agregados (previsualización de la prenda, color, talla, cantidad, detalles de estampados frontal/posterior y precio).
    *   **Checkout**: Formulario de facturación y resumen final detallado del pedido.
*   ⚡ **Rendimiento y Diseño Premium**:
    *   Construido en Vanilla JS y optimizado con **Vite** para una carga ultrarrápida.
    *   Estética urbana futurista con modo oscuro nativo, gradientes y microanimaciones suaves.
    *   Diseño adaptativo (Responsive) para celulares y computadores.

---

## 🛠️ Stack Tecnológico

1.  **Core**: HTML5, Vanilla JavaScript (ES6 Modules)
2.  **Lienzo Interactivo (Canvas)**: [Fabric.js (v6.5.1)](https://fabricjs.com/)
3.  **Estilos (CSS)**: Vanilla CSS con Variables Customizadas y sistema de componentes.
4.  **Fuentes**: Inter, Outfit, Space Grotesk (vía Google Fonts)
5.  **Herramienta de Construcción**: [Vite (v6)](https://vite.dev/)

---

## 📁 Estructura del Proyecto

```text
tienda/
├── public/                 # Archivos estáticos
│   ├── images/             # Mockups de prendas y assets visuales
│   └── favicon.svg         # Icono de la pestaña
├── src/                    # Código fuente
│   ├── components/         # Componentes reutilizables (Navbar, Footer, Modal, etc.)
│   ├── data/               # Definiciones de productos y estampados
│   │   ├── designs.js      # Catálogo de estampados y SVG
│   │   └── products.js     # Datos de prendas y colores
│   ├── pages/              # Páginas principales
│   │   ├── Cart.js         # Vista de carrito de compras
│   │   ├── Catalog.js      # Catálogo de prendas bases
│   │   ├── Checkout.js     # Formulario de pago y resumen
│   │   ├── Customizer.js   # Personalizador con Fabric.js (Core del editor)
│   │   └── Home.js         # Página de inicio
│   ├── styles/             # Hojas de estilo estructuradas
│   │   ├── index.css       # Variables globales y reset
│   │   ├── components.css  # Estilos de botones, inputs y UI común
│   │   ├── animations.css  # Transiciones y microanimaciones
│   │   └── pages.css       # Estilos específicos de cada vista
│   ├── utils/              # Funciones auxiliares y formateadores
│   ├── main.js             # Punto de entrada de la aplicación y layout
│   ├── router.js           # Enrutador cliente basado en hashes e historial
│   └── store.js            # Manejo del estado global (Carrito, Selección de productos)
├── index.html              # Estructura HTML base de la SPA
├── package.json            # Configuración de dependencias y scripts npm
├── vite.config.js          # Configuración del empaquetador Vite
└── README.md               # Este archivo de documentación
```

---

## 🚀 Empezando

### Requisitos Previos

Asegúrate de tener instalado [Node.js](https://nodejs.org/) (versión 18 o superior recomendada) y npm.

### Instalación

1.  Clona el repositorio:
    ```bash
    git clone https://github.com/SebastianCl/thalamus-lab.git
    cd tienda
    ```

2.  Instala las dependencias:
    ```bash
    npm install
    ```

### Comandos de Desarrollo

*   **Iniciar el servidor de desarrollo**:
    ```bash
    npm run dev
    ```
    *Abre [http://localhost:5173](http://localhost:5173) en tu navegador para ver la aplicación en vivo.*

*   **Construir para producción**:
    ```bash
    npm run build
    ```
    *Genera el directorio `dist/` listo para producción.*

*   **Previsualizar la compilación de producción**:
    ```bash
    npm run preview
    ```
