# Reporte de Estructura General del Frontend: Archivos Existentes y Pendientes

Este documento detalla el estado actual de la estructura de carpetas, archivos y dependencias de la aplicación **Cocina Peruana** en el directorio `Frontend/`, comparándolo con las especificaciones establecidas en la documentación técnica (`readme.MD`).

---

## 📊 Resumen de Estado

| Componente de Estructura | Estado | Detalles |
| :--- | :---: | :--- |
| **Dependencias principales** | ✅ Completo | React, React Router, Framer Motion, Firebase, clsx, vite-plugin-pwa. |
| **Estilos Globales (`src/styles`)** | ✅ Completo | `global.css`, `variables.css`, `accessibility.css`. |
| **Capa de Datos y Constantes** | 🟨 Parcial | Catálogo JSON creado. Falta la documentación del esquema (`schema.md`). |
| **Servicios (`src/services`)** | ✅ Completo | Datos, Almacenamiento, Reconocimiento de Voz y Analíticas locales. |
| **Contextos y Ganchos (`src/context`, `src/hooks`)** | ✅ Completo | Contextos globales de app y cocina, y 7 custom hooks. |
| **Componentes de Presentación (`src/components`)** | ✅ Completo | 20 archivos JSX con sus respectivos CSS Modules. |
| **Pantallas (`src/screens`)** | ❌ Pendiente | Falta implementar los componentes JSX de las 7 pantallas del flujo. |
| **Enrutador (`src/router`)** | ❌ Pendiente | Falta crear el enrutador (`AppRouter.jsx`) y conectarlo en la raíz (`App.jsx`). |
| **Assets Públicos y de Imágenes** | ❌ Pendiente | Falta crear la carpeta de imágenes WebP y la PWA metadata. |
| **Scripts Auxiliares (`scripts/`)** | ❌ Pendiente | Falta crear los scripts de validación del JSON y compresión de WebP. |

---

## 🔍 Detalle de Archivos Faltantes

A continuación se lista detalladamente lo que hace falta por generar para completar la **estructura general** del proyecto:

### 1. Pantallas Principales (`src/screens/`)
Falta crear el archivo lógico `.jsx` para cada pantalla (actualmente solo existen los estilos de la SplashScreen):

- [ ] `src/screens/SplashScreen/SplashScreen.jsx` *(Pantalla de carga inicial)*
- [ ] `src/screens/HomeScreen/HomeScreen.jsx` y `HomeScreen.module.css` *(Menú principal, categorías e historial)*
- [ ] `src/screens/CategoryScreen/CategoryScreen.jsx` y `CategoryScreen.module.css` *(Subcategorías)*
- [ ] `src/screens/DishListScreen/DishListScreen.jsx` y `DishListScreen.module.css` *(Listado de platos)*
- [ ] `src/screens/RecipeScreen/RecipeScreen.jsx` y `RecipeScreen.module.css` *(Ficha estática de receta)*
- [ ] `src/screens/CookingScreen/CookingScreen.jsx` y `CookingScreen.module.css` *(Modo Cocina interactivo)*
- [ ] `src/screens/FavoritesScreen/FavoritesScreen.jsx` y `FavoritesScreen.module.css` *(Lista de favoritos)*

---

### 2. Enrutamiento y Conexión Raíz (`src/router/` y Raíz)
- [ ] `src/router/AppRouter.jsx` *(Definición de rutas con React Router DOM usando HashRouter)*
- [ ] Modificar `src/App.jsx` *(Para envolver el enrutador dentro de los context providers de `AppContext` y `CookingContext`)*
- [ ] Modificar `src/main.jsx` *(Para importar correctamente los estilos globales y montar la aplicación)*

---

### 3. Assets Públicos y Archivos PWA (`public/` y `src/assets/`)
- [ ] `public/manifest.json` *(Manifest con la metadata del PWA: nombre, colores, orientación)*
- [ ] `public/favicon.ico` *(Favicon referenciado en la configuración de VitePWA)*
- [ ] Directorio de imágenes del catálogo en WebP:
  - `src/assets/images/criolla/lomo-saltado.webp`
  - `src/assets/images/criolla/aji-de-gallina.webp`
  - `src/assets/images/criolla/ceviche-clasico.webp`
  - `src/assets/images/chifa/arroz-chaufa.webp`
  - `src/assets/images/sierra/pachamanca.webp`
  - `src/assets/images/selva/juane.webp`

---

### 4. Documentación y Scripts Utilitarios
- [ ] `src/data/schema.md` *(Especificación formal del esquema JSON de recetas)*
- [ ] `scripts/validateCatalog.js` *(Script de Node.js para validar la estructura del JSON y sus unidades de medida antes de compilar)*
- [ ] `scripts/compressWebP.js` *(Script de Node.js para automatizar la compresión y conversión de imágenes)*

---

## 🛠️ Próximos Pasos Recomendados

Para culminar la estructura de la aplicación, el orden sugerido de implementación es:

1. **Crear el `AppRouter.jsx` y modificar `App.jsx` / `main.jsx`** para tener la navegación básica en blanco funcionando.
2. **Generar los componentes de las pantallas (`screens`)** conectándolos a sus respectivos hooks y estilos.
3. **Crear el `manifest.json` y stubs/imágenes WebP** en el folder de assets para evitar errores de renderizado.
4. **Agregar los scripts de soporte** en el root (`scripts/`).
