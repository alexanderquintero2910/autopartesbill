# 🔧 Autopartes Bill - Tienda de Repuestos Mecánicos

Tienda web moderna de autopartes construida con React, React Bootstrap y JavaScript.

## 🚀 Características

- **Catálogo de Productos**: Amplia gama de repuestos mecánicos organizados por categorías
- **Carrito de Compras**: Gestión completa del carrito con persistencia local
- **Búsqueda y Filtros**: Búsqueda por nombre y filtrado por categorías
- **Diseño Responsive**: Adaptado para todos los dispositivos
- **Mapa de Navegación**: Visualización completa de la estructura del sitio
- **Imágenes Reales**: Productos con imágenes reales de autopartes desde la web

## 📋 Tecnologías Utilizadas

- React 18.2.0
- React Router DOM 6.20.0
- React Bootstrap 2.9.1
- Bootstrap 5.3.2
- Vite 5.0.8

## 🛠️ Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm run dev
```

3. Abre tu navegador en `http://localhost:5173`

## 📦 Construcción para Producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist`.

## 🌐 Despliegue

### Opción 1: Vercel (Recomendado)

1. Instala Vercel CLI:
```bash
npm i -g vercel
```

2. Despliega:
```bash
vercel
```

3. Sigue las instrucciones en pantalla. Tu sitio estará disponible en una URL como: `https://tu-proyecto.vercel.app`

### Opción 2: Netlify

1. Instala Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Construye el proyecto:
```bash
npm run build
```

3. Despliega:
```bash
netlify deploy --prod --dir=dist
```

### Opción 3: GitHub Pages

1. Instala `gh-pages`:
```bash
npm install --save-dev gh-pages
```

2. Agrega al `package.json`:
```json
"homepage": "https://tu-usuario.github.io/autopartes-bill",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Despliega:
```bash
npm run deploy
```

## 📱 Estructura del Proyecto

```
autopartes-bill/
├── public/
│   └── images/          # Carpeta para imágenes locales (opcional)
├── src/
│   ├── components/      # Componentes reutilizables
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── ProductCard.jsx
│   ├── pages/           # Páginas principales
│   │   ├── Home.jsx
│   │   ├── Productos.jsx
│   │   ├── ProductoDetalle.jsx
│   │   ├── Carrito.jsx
│   │   ├── Contacto.jsx
│   │   └── MapaNavegacion.jsx
│   ├── context/         # Context API
│   │   └── CartContext.jsx
│   ├── data/            # Datos estáticos
│   │   └── products.js
│   ├── App.jsx          # Componente principal
│   ├── main.jsx         # Punto de entrada
│   └── index.css        # Estilos globales
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🗺️ Mapa de Navegación Completo

### Estructura de Rutas

```
/
├── / (Inicio)
│   └── Página principal con productos destacados
│
├── /productos (Catálogo)
│   ├── Vista de lista con todos los productos
│   ├── Filtros por categoría
│   ├── Búsqueda de productos
│   └── /productos/:id (Detalle de Producto)
│       ├── Vista detallada del producto
│       ├── Información completa
│       └── Botón agregar al carrito
│
├── /carrito (Carrito de Compras)
│   ├── Lista de productos seleccionados
│   ├── Modificar cantidades
│   ├── Eliminar productos
│   ├── Resumen de pedido
│   └── Total a pagar
│
├── /contacto (Contacto)
│   ├── Formulario de contacto
│   ├── Información de la empresa
│   └── Datos de contacto
│
└── /mapa-navegacion (Mapa de Navegación)
    └── Visualización interactiva de todas las rutas
```

### Tabla de Navegación

| Ruta | Componente | Descripción | Funcionalidades |
|------|-----------|-------------|-----------------|
| `/` | `Home.jsx` | Página de inicio | • Productos destacados<br>• Información de la empresa<br>• Enlaces rápidos |
| `/productos` | `Productos.jsx` | Catálogo completo | • Lista de productos<br>• Filtro por categoría<br>• Búsqueda por nombre<br>• Tarjetas de productos |
| `/productos/:id` | `ProductoDetalle.jsx` | Detalle del producto | • Imagen ampliada<br>• Descripción completa<br>• Precio y stock<br>• Agregar al carrito |
| `/carrito` | `Carrito.jsx` | Carrito de compras | • Lista de productos<br>• Modificar cantidades<br>• Eliminar productos<br>• Resumen y total |
| `/contacto` | `Contacto.jsx` | Formulario de contacto | • Formulario de contacto<br>• Información de contacto<br>• Validación de campos |
| `/mapa-navegacion` | `MapaNavegacion.jsx` | Mapa del sitio | • Visualización de rutas<br>• Descripción de páginas<br>• Enlaces a todas las secciones |

### Flujo de Navegación del Usuario

```
1. Usuario llega a la página de INICIO (/)
   ↓
2. Puede navegar a PRODUCTOS (/productos)
   ↓
3. Selecciona un producto → DETALLE (/productos/:id)
   ↓
4. Agrega al carrito → CARRITO (/carrito)
   ↓
5. Puede continuar comprando o proceder al pago
   ↓
6. También puede acceder a CONTACTO (/contacto) o MAPA (/mapa-navegacion)
```

### Componentes de Navegación

#### Header (Navegación Principal)
- **Inicio**: Enlace a la página principal
- **Productos**: Enlace al catálogo completo
- **Contacto**: Enlace al formulario de contacto
- **Mapa de Navegación**: Enlace al mapa del sitio
- **Carrito**: Indicador con cantidad de items

#### Footer
- Información de la empresa
- Datos de contacto
- Copyright

### Categorías de Productos

- **Filtros**: Filtros de aceite, aire, etc.
- **Frenos**: Pastillas, discos de freno
- **Eléctrico**: Baterías, alternadores
- **Lubricantes**: Aceites de motor
- **Suspensión**: Amortiguadores
- **Motor**: Bujías, correas de distribución
- **Refrigeración**: Radiadores, termostatos

## 📝 Notas Importantes

- **Carrito Persistente**: El carrito se guarda automáticamente en el localStorage del navegador
- **Productos Estáticos**: Los productos están definidos en `src/data/products.js`
- **Imágenes**: Las imágenes se cargan desde Unsplash (servicio de imágenes gratuito)
- **Responsive**: El diseño se adapta a móviles, tablets y escritorio
- **Rutas Dinámicas**: Los productos usan rutas dinámicas (`/productos/:id`)

## 🖼️ Imágenes de Productos

Las imágenes de los productos se cargan desde Unsplash, un servicio gratuito de imágenes de alta calidad. Cada producto tiene una imagen única relacionada con autopartes y vehículos.

Si deseas usar tus propias imágenes:
1. Coloca las imágenes en `public/images/`
2. Actualiza las URLs en `src/data/products.js`:
   ```javascript
   image: '/images/nombre-imagen.jpg'
   ```

## 🔧 Personalización

### Agregar Nuevos Productos

Edita el archivo `src/data/products.js` y agrega un nuevo objeto al array `products`:

```javascript
{
  id: 13,
  name: 'Nombre del Producto',
  category: 'Categoría',
  price: 99.99,
  image: 'URL_de_imagen',
  description: 'Descripción del producto',
  stock: 50
}
```

### Modificar Categorías

Edita el array `categories` en `src/data/products.js`:

```javascript
export const categories = ['Todos', 'Nueva Categoría', ...]
```

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Desarrollo

Para contribuir o modificar el proyecto:

1. Clona el repositorio
2. Instala las dependencias: `npm install`
3. Inicia el servidor de desarrollo: `npm run dev`
4. Realiza tus modificaciones
5. Construye para producción: `npm run build`

---

**Desarrollado con ❤️ para Autopartes Bill**
