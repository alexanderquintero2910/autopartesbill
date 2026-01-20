# 🚀 Guía de Despliegue - Autopartes Bill

Esta guía te ayudará a desplegar tu tienda de autopartes en diferentes plataformas.

## 🌐 Opción 1: Vercel (Recomendado - Más Fácil)

### Pasos:

1. **Instala Vercel CLI** (opcional, también puedes usar la interfaz web):
```bash
npm i -g vercel
```

2. **Despliega desde la terminal**:
```bash
vercel
```

3. **O despliega desde la web**:
   - Ve a [vercel.com](https://vercel.com)
   - Conecta tu repositorio de GitHub/GitLab/Bitbucket
   - Vercel detectará automáticamente que es un proyecto Vite
   - Haz clic en "Deploy"

4. **Tu sitio estará disponible en**: `https://tu-proyecto.vercel.app`

### Ventajas:
- ✅ Despliegue automático desde Git
- ✅ HTTPS gratuito
- ✅ CDN global
- ✅ Dominio personalizado gratuito

---

## 🌐 Opción 2: Netlify

### Pasos:

1. **Instala Netlify CLI** (opcional):
```bash
npm i -g netlify-cli
```

2. **Construye el proyecto**:
```bash
npm run build
```

3. **Despliega**:
```bash
netlify deploy --prod --dir=dist
```

4. **O despliega desde la web**:
   - Ve a [netlify.com](https://netlify.com)
   - Arrastra la carpeta `dist` a la interfaz
   - O conecta tu repositorio Git

5. **Tu sitio estará disponible en**: `https://tu-proyecto.netlify.app`

---

## 🌐 Opción 3: GitHub Pages

### Pasos:

1. **Instala gh-pages**:
```bash
npm install --save-dev gh-pages
```

2. **Agrega al `package.json`** (ya está configurado):
```json
"homepage": "https://tu-usuario.github.io/autopartes-bill",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. **Despliega**:
```bash
npm run deploy
```

4. **Configura en GitHub**:
   - Ve a Settings > Pages
   - Selecciona la rama `gh-pages`
   - Tu sitio estará en: `https://tu-usuario.github.io/autopartes-bill`

---

## 🌐 Opción 4: Render

### Pasos:

1. Ve a [render.com](https://render.com)
2. Crea una nueva "Static Site"
3. Conecta tu repositorio
4. Configura:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
5. Despliega

---

## 📝 Notas Importantes

- **Variables de Entorno**: Si necesitas variables de entorno, configúralas en el panel de tu plataforma
- **Dominio Personalizado**: Todas las plataformas permiten agregar un dominio personalizado
- **Actualizaciones**: Con Vercel y Netlify, cada push a Git despliega automáticamente

## 🔗 URLs de Ejemplo

Después del despliegue, tu sitio estará disponible en una URL pública como:
- `https://autopartes-bill.vercel.app`
- `https://autopartes-bill.netlify.app`
- `https://tu-usuario.github.io/autopartes-bill`

¡Cualquier persona podrá acceder a tu tienda desde cualquier parte del mundo! 🌍
