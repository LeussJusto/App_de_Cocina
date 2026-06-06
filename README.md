# 📱 App de Cocina Peruana — Documentación Técnica Completa
### Plan de Trabajo · Arquitectura · Estructura de Proyecto · Flujos de Pantalla

> **Versión:** MVP / Beta v1.0.0  
> **País inicial:** Perú  
> **Stack:** React · Web Speech API · LocalStorage · JSON estático · WebP  
> **Modo de operación:** 100% Offline (Pure Offline Architecture)

---

## Tabla de Contenidos

1. [Resumen Técnico](#1-resumen-técnico)
2. [Stack Tecnológico y Librerías](#2-stack-tecnológico-y-librerías)
3. [Estructura de Carpetas y Archivos](#3-estructura-de-carpetas-y-archivos)
4. [Descripción Detallada de Archivos](#4-descripción-detallada-de-archivos)
5. [Esquema del JSON de Datos](#5-esquema-del-json-de-datos)
6. [Arquitectura Offline (Pure Offline)](#6-arquitectura-offline-pure-offline)
7. [Sistema de Almacenamiento Local](#7-sistema-de-almacenamiento-local)
8. [Flujos de Navegación por Pantalla](#8-flujos-de-navegación-por-pantalla)
9. [Módulo de Voz (Speech API)](#9-módulo-de-voz-speech-api)
10. [Módulo de Analíticas (Firebase)](#10-módulo-de-analíticas-firebase)
11. [Requerimientos Funcionales — Mapa de Implementación](#11-requerimientos-funcionales--mapa-de-implementación)
12. [Requerimientos No Funcionales — Mapa de Implementación](#12-requerimientos-no-funcionales--mapa-de-implementación)
13. [Convenciones y Reglas de Código](#13-convenciones-y-reglas-de-código)

---

## 1. Resumen Técnico

La aplicación es una **Single Page Application (SPA) móvil empaquetada** construida sobre React. Opera en modo **Pure Offline**: todos los datos, imágenes y lógica residen en el paquete de instalación del dispositivo. No existe servidor propio ni API externa para las funciones críticas.

### Principios de diseño técnico

| Principio | Descripción |
|-----------|-------------|
| **Offline First** | Toda función culinaria funciona sin red. La red solo se usa para analytics asíncronos |
| **Local Data Layer** | El catálogo vive en un archivo JSON estático importado en tiempo de compilación |
| **Bimodal UX** | Dos modos: Vista Estática (scroll) y Modo Cocina (tarjetas full-screen) |
| **Accessibility First** | WCAG AA, tipografía mínima 20pt en Modo Cocina, contraste 4.5:1 |
| **Voice Control Local** | Web Speech API sin enviar audio a servidores externos |
| **Zero PII** | Sin login, sin datos personales, sin tracking identificable |
| **Lightweight Bundle** | Imágenes WebP comprimidas, paquete ≤ 45 MB |

### Flujo de datos simplificado

```
JSON estático (build)
       │
       ▼
DataService (indexa y filtra en memoria)
       │
       ▼
React Context (estado global)
       │
       ├──► Componentes de UI (Categorías, Subcategorías, Platos)
       │
       ├──► Modo Cocina (tarjetas paso a paso)
       │
       └──► LocalStorage (favoritos, historial, progreso)
```

---

## 2. Stack Tecnológico y Librerías

### 2.1 Core

| Librería / Tecnología | Versión mínima | Propósito | Compatibilidad offline |
|-----------------------|---------------|-----------|----------------------|
| **React** | 18.x | Framework principal, renderizado de componentes funcionales con Hooks | ✅ Sí |
| **React DOM** | 18.x | Renderizado web/móvil | ✅ Sí |
| **React Router DOM** | 6.x | Navegación entre pantallas sin recarga | ✅ Sí (hash routing) |

### 2.2 UI y Estilos

| Librería | Versión mínima | Propósito | Notas |
|----------|---------------|-----------|-------|
| **CSS Modules** | — | Estilos encapsulados por componente, sin colisiones | Nativo en React |
| **clsx** | 2.x | Composición condicional de clases CSS | Muy liviano (~0.5 KB) |
| **Framer Motion** | 11.x | Animaciones de transición entre tarjetas del Modo Cocina | Solo se carga en Modo Cocina |

> **¿Por qué Framer Motion y no CSS puro?**  
> El deslizamiento de tarjetas en el Modo Cocina requiere detección de gestos táctiles (swipe) y animaciones de entrada/salida coordinadas con el estado de React. Framer Motion provee `AnimatePresence` y `useMotionValue` para esto sin necesidad de librerías de gestos adicionales.

### 2.3 Almacenamiento y Datos

| Tecnología | Propósito | Notas |
|------------|-----------|-------|
| **JSON estático (import)** | Base de datos del catálogo completo | Importado en build, reside en memoria |
| **Web Storage API (localStorage)** | Favoritos, historial, progreso de receta | Nativo del navegador/webview |
| **idb-keyval** | 2.x (opcional) | Alternativa IndexedDB si localStorage resulta insuficiente para el catálogo | Fallback para dispositivos de gama baja |

### 2.4 Voz y Accesibilidad

| API / Librería | Propósito | Notas |
|----------------|-----------|-------|
| **Web Speech API — SpeechRecognition** | Reconocimiento de comandos de voz local | Nativo, sin dependencia de red externa |
| **Web Speech API — SpeechSynthesis (TTS)** | Lectura en voz alta de instrucciones | Motor nativo del SO (Google/Siri) |

### 2.5 Analíticas

| Librería | Versión | Propósito | Modo offline |
|----------|---------|-----------|--------------|
| **Firebase SDK (Analytics)** | 10.x (modular) | Eventos anónimos de comportamiento | ✅ Cola local, envío asíncrono |

> **Importante:** Se importa **únicamente** el módulo `firebase/analytics` de la SDK modular (tree-shakeable), no el SDK completo. Esto mantiene el bundle ligero.

### 2.6 Herramientas de Build

| Herramienta | Versión | Propósito |
|-------------|---------|-----------|
| **Vite** | 5.x | Bundler y servidor de desarrollo ultrarrápido |
| **vite-plugin-pwa** | 0.19.x | Genera Service Worker para cacheo offline de assets |
| **imagemin-webp** | 7.x | Compresión automática de imágenes a WebP en build |
| **ESLint + Prettier** | — | Calidad y formateo de código |

### 2.7 Compatibilidad de Sistema Operativo

| SO | Versión mínima | Motor de voz |
|----|---------------|--------------|
| **Android** | 8.0 (API 26) | Google Voice Services |
| **iOS** | 15.0 | AVSpeechSynthesizer (Siri core) |

---

## 3. Estructura de Carpetas y Archivos

```
cocina-peruana-app/
│
├── public/                          # Assets estáticos públicos (no procesados por Vite)
│   ├── favicon.ico
│   └── manifest.json                # PWA manifest (nombre, ícono, orientación)
│
├── src/                             # Código fuente principal
│   │
│   ├── assets/                      # Assets procesados por Vite
│   │   └── images/                  # Imágenes WebP de los platos
│   │       ├── criolla/
│   │       │   ├── lomo-saltado.webp
│   │       │   ├── aji-de-gallina.webp
│   │       │   └── ceviche-clasico.webp
│   │       ├── chifa/
│   │       │   ├── arroz-chaufa.webp
│   │       │   └── wantan-frito.webp
│   │       ├── selva/
│   │       │   └── juane.webp
│   │       └── sierra/
│   │           └── pachamanca.webp
│   │
│   ├── data/                        # Capa de datos locales (JSON estático)
│   │   ├── peru.json                # Catálogo completo de Perú (categorías → platos)
│   │   └── schema.md                # Documentación del esquema JSON (este archivo)
│   │
│   ├── services/                    # Capa de servicios (lógica de datos, sin UI)
│   │   ├── DataService.js           # Indexa, filtra y consulta el JSON local
│   │   ├── StorageService.js        # Abstracción sobre localStorage (favoritos, progreso)
│   │   ├── AnalyticsService.js      # Cola local + envío asíncrono a Firebase
│   │   └── VoiceService.js          # Inicializa y gestiona Web Speech API
│   │
│   ├── context/                     # Estado global con React Context
│   │   ├── AppContext.jsx            # Contexto raíz: país activo, preferencias
│   │   └── CookingContext.jsx        # Contexto del Modo Cocina: paso actual, voz activa
│   │
│   ├── hooks/                       # Custom Hooks reutilizables
│   │   ├── useDataCatalog.js        # Consume DataService, expone categorías/platos
│   │   ├── useFavorites.js          # CRUD de favoritos en localStorage
│   │   ├── useCookingHistory.js     # Historial de platos cocinados
│   │   ├── useVoiceControl.js       # Escucha comandos de voz y ejecuta acciones
│   │   ├── useTTS.js                # Text-to-Speech: lectura de pasos
│   │   ├── useCookingSession.js     # Gestión del paso actual + persistencia de progreso
│   │   └── useAnalytics.js          # Encola eventos y dispara sync cuando hay red
│   │
│   ├── components/                  # Componentes de presentación (UI pura)
│   │   │
│   │   ├── common/                  # Componentes genéricos reutilizables
│   │   │   ├── Button/
│   │   │   │   ├── Button.jsx
│   │   │   │   └── Button.module.css
│   │   │   ├── Badge/
│   │   │   │   ├── Badge.jsx
│   │   │   │   └── Badge.module.css
│   │   │   ├── ImageOptimized/
│   │   │   │   ├── ImageOptimized.jsx   # Envuelve <img> con lazy loading y fallback
│   │   │   │   └── ImageOptimized.module.css
│   │   │   ├── LoadingSpinner/
│   │   │   │   ├── LoadingSpinner.jsx
│   │   │   │   └── LoadingSpinner.module.css
│   │   │   └── EmptyState/
│   │   │       ├── EmptyState.jsx       # Estado vacío o de error con mensaje amigable
│   │   │       └── EmptyState.module.css
│   │   │
│   │   ├── navigation/              # Componentes de navegación
│   │   │   ├── BottomNav/
│   │   │   │   ├── BottomNav.jsx        # Barra de navegación inferior (Inicio, Favoritos)
│   │   │   │   └── BottomNav.module.css
│   │   │   └── BackButton/
│   │   │       ├── BackButton.jsx
│   │   │       └── BackButton.module.css
│   │   │
│   │   ├── catalog/                 # Componentes del catálogo culinario
│   │   │   ├── CategoryCard/
│   │   │   │   ├── CategoryCard.jsx     # Tarjeta de categoría (Criolla, Chifa, etc.)
│   │   │   │   └── CategoryCard.module.css
│   │   │   ├── SubcategoryList/
│   │   │   │   ├── SubcategoryList.jsx  # Lista de subcategorías (Sopas, Frituras, etc.)
│   │   │   │   └── SubcategoryList.module.css
│   │   │   ├── DishCard/
│   │   │   │   ├── DishCard.jsx         # Tarjeta de plato con imagen WebP y nombre
│   │   │   │   └── DishCard.module.css
│   │   │   └── FavoriteButton/
│   │   │       ├── FavoriteButton.jsx   # Ícono corazón toggle con estado persistido
│   │   │       └── FavoriteButton.module.css
│   │   │
│   │   ├── recipe/                  # Componentes de la ficha de receta estática
│   │   │   ├── RecipeHeader/
│   │   │   │   ├── RecipeHeader.jsx     # Imagen grande + nombre + tiempo de preparación
│   │   │   │   └── RecipeHeader.module.css
│   │   │   ├── IngredientList/
│   │   │   │   ├── IngredientList.jsx   # Lista de ingredientes con cantidad y unidad
│   │   │   │   └── IngredientList.module.css
│   │   │   ├── StepList/
│   │   │   │   ├── StepList.jsx         # Secuencia de pasos numerados (vista estática)
│   │   │   │   └── StepList.module.css
│   │   │   └── EnterCookingButton/
│   │   │       ├── EnterCookingButton.jsx  # Botón CTA "Entrar a Modo Cocina"
│   │   │       └── EnterCookingButton.module.css
│   │   │
│   │   └── cooking/                 # Componentes exclusivos del Modo Cocina
│   │       ├── CookingCard/
│   │       │   ├── CookingCard.jsx      # Tarjeta individual de un paso (full-screen)
│   │       │   └── CookingCard.module.css
│   │       ├── CookingProgress/
│   │       │   ├── CookingProgress.jsx  # Indicador de progreso (paso X de N)
│   │       │   └── CookingProgress.module.css
│   │       ├── VoiceIndicator/
│   │       │   ├── VoiceIndicator.jsx   # Ícono animado que muestra si el mic está activo
│   │       │   └── VoiceIndicator.module.css
│   │       ├── TTSButton/
│   │       │   ├── TTSButton.jsx        # Botón para activar lectura en voz alta
│   │       │   └── TTSButton.module.css
│   │       └── CookingNavButtons/
│   │           ├── CookingNavButtons.jsx    # Botones Anterior / Siguiente táctiles
│   │           └── CookingNavButtons.module.css
│   │
│   ├── screens/                     # Pantallas principales (containers con lógica)
│   │   ├── SplashScreen/
│   │   │   ├── SplashScreen.jsx         # Pantalla de carga inicial (splash)
│   │   │   └── SplashScreen.module.css
│   │   ├── HomeScreen/
│   │   │   ├── HomeScreen.jsx           # Inicio: categorías + platos más cocinados
│   │   │   └── HomeScreen.module.css
│   │   ├── CategoryScreen/
│   │   │   ├── CategoryScreen.jsx       # Listado de subcategorías de una categoría
│   │   │   └── CategoryScreen.module.css
│   │   ├── DishListScreen/
│   │   │   ├── DishListScreen.jsx       # Grilla de platos de una subcategoría
│   │   │   └── DishListScreen.module.css
│   │   ├── RecipeScreen/
│   │   │   ├── RecipeScreen.jsx         # Recetario completo (vista estática + scroll)
│   │   │   └── RecipeScreen.module.css
│   │   ├── CookingScreen/
│   │   │   ├── CookingScreen.jsx        # Modo Cocina (tarjetas full-screen)
│   │   │   └── CookingScreen.module.css
│   │   └── FavoritesScreen/
│   │       ├── FavoritesScreen.jsx      # Lista de platos marcados como favoritos
│   │       └── FavoritesScreen.module.css
│   │
│   ├── router/
│   │   └── AppRouter.jsx            # Definición de rutas con React Router DOM
│   │
│   ├── constants/
│   │   ├── routes.js                # Constantes de rutas (evita strings hardcodeados)
│   │   ├── storageKeys.js           # Claves de localStorage (FAVORITES_KEY, etc.)
│   │   ├── voiceCommands.js         # Diccionario de palabras clave de voz
│   │   └── analyticsEvents.js       # Nombres de eventos para Firebase Analytics
│   │
│   ├── utils/
│   │   ├── formatTime.js            # Formatea minutos → "1h 30min"
│   │   ├── generateDeviceToken.js   # Token anónimo de hardware para analytics
│   │   └── storage.js              # Helpers para leer/escribir JSON en localStorage
│   │
│   ├── styles/
│   │   ├── global.css               # Reset CSS + variables CSS globales + tipografía base
│   │   ├── variables.css            # Variables de diseño: colores, spacing, radios
│   │   └── accessibility.css        # Estilos de accesibilidad: focus, contraste, font-size
│   │
│   ├── App.jsx                      # Componente raíz: providers + router
│   └── main.jsx                     # Entry point de Vite (ReactDOM.createRoot)
│
├── .env                             # Variables de entorno (Firebase config keys)
├── .env.example                     # Plantilla de variables de entorno (sin valores reales)
├── vite.config.js                   # Configuración de Vite + plugin PWA + aliases
├── package.json                     # Dependencias y scripts de npm
├── .eslintrc.json                   # Reglas de ESLint
└── README.md                        # Guía de instalación y ejecución del proyecto
```

---

## 4. Descripción Detallada de Archivos

### 4.1 Capa de Datos (`src/data/`)

#### `peru.json`
Archivo JSON estático que contiene el catálogo completo del nodo Perú. Es la única fuente de verdad para categorías, subcategorías, platos, ingredientes y pasos. Se importa en tiempo de compilación directamente en `DataService.js`. **No se realiza ninguna llamada HTTP** para obtener estos datos.

#### `schema.md`
Documentación interna del esquema JSON: describe cada campo, su tipo, si es obligatorio y los valores permitidos (especialmente las unidades de medida peruanas definidas en RN-03).

---

### 4.2 Capa de Servicios (`src/services/`)

#### `DataService.js`
Responsabilidad única: **proveer acceso eficiente al catálogo local**. Importa `peru.json`, construye índices en memoria al inicializar la app y expone funciones de consulta puras (sin efectos secundarios).

```javascript
// Funciones que expone DataService.js
getCountries()                          // ['peru'] — para futura expansión
getCategories(countryId)               // Categorías de un país
getSubcategories(countryId, categoryId) // Subcategorías
getDishes(countryId, categoryId, subcategoryId) // Lista de platos
getDishById(dishId)                    // Detalle completo de un plato
searchDishes(query)                    // Búsqueda full-text (futuro)
```

**¿Por qué indexar en memoria?**  
El JSON completo se parsea una sola vez al montar `AppContext`. Luego todas las consultas son operaciones de array en RAM (O(n)), lo que garantiza la latencia < 100ms exigida por RNF-1.1 sin ninguna I/O.

---

#### `StorageService.js`
Abstracción sobre `localStorage` que provee una interfaz tipada y segura. Maneja errores de cuota excedida o storage no disponible.

```javascript
// Funciones que expone StorageService.js
getFavorites()                  // → string[] (array de dishIds)
addFavorite(dishId)             // Agrega sin duplicar (RN-04)
removeFavorite(dishId)
isFavorite(dishId)              // → boolean

getCookingHistory()             // → { [dishId]: number } (conteo)
incrementCookCount(dishId)      // Incrementa +1 al terminar receta (RN-05)

saveCookingProgress(dishId, stepIndex) // Persiste progreso (RNF-3.2)
getCookingProgress()            // → { dishId, stepIndex } | null
clearCookingProgress()          // Al terminar o salir manualmente
```

---

#### `AnalyticsService.js`
Implementa la **cola local de eventos** (RN-06). Los eventos se guardan en `localStorage` y se envían a Firebase solo cuando hay red activa.

```javascript
// Funciones que expone AnalyticsService.js
trackEvent(eventName, params)   // Encola el evento localmente
flushQueue()                    // Envía todos los eventos encolados a Firebase
initNetworkListener()           // Escucha navigator.onLine y dispara flushQueue()
```

**Flujo interno:**
```
Usuario hace click en un plato
         │
         ▼
trackEvent('dish_opened', { dishId, categoryId })
         │
         ▼
¿Hay conexión a internet? ──── SÍ ──► logEvent(analytics, ...) directo
         │ NO
         ▼
localStorage['analytics_queue'] = [...eventos previos, nuevoEvento]
         │
         ▼ (cuando el dispositivo recupera red)
window.addEventListener('online', flushQueue)
         │
         ▼
Envía todos los eventos encolados a Firebase en batch
```

---

#### `VoiceService.js`
Encapsula la inicialización y ciclo de vida de la `Web Speech API`. Es instanciado y controlado desde `useVoiceControl.js`.

```javascript
// Funciones que expone VoiceService.js
init()                          // Verifica soporte del navegador
startListening(onResult)        // Inicia SpeechRecognition continuo
stopListening()                 // Detiene reconocimiento y libera recursos
speak(text)                     // Invoca SpeechSynthesis (TTS)
cancelSpeaking()                // Cancela dictado en curso
isSupported()                   // → boolean (para degradación elegante)
```

---

### 4.3 React Context (`src/context/`)

#### `AppContext.jsx`
Estado global de la aplicación. Se monta en la raíz (`App.jsx`) y persiste durante toda la sesión.

```javascript
// Estado que provee AppContext
{
  activeCountry: 'peru',          // País activo (solo Peru en MVP)
  catalog: {...},                 // Datos indexados del JSON (cargados 1 vez)
  favorites: [],                  // Array de dishIds sincronizado con localStorage
  cookingHistory: {},             // { dishId: count } sincronizado con localStorage
  isVoiceSupported: boolean,      // Detectado al montar
}
```

#### `CookingContext.jsx`
Estado específico del Modo Cocina. Solo existe mientras `CookingScreen` está montada.

```javascript
// Estado que provee CookingContext
{
  dish: {},                       // Plato completo en ejecución
  currentStepIndex: 0,            // Paso actual (0-based)
  totalSteps: N,                  // Total de pasos de la receta
  isListening: boolean,           // Si el micrófono está activo
  isSpeaking: boolean,            // Si el TTS está dictando
  goToNext: fn,                   // Avanza al siguiente paso
  goToPrev: fn,                   // Retrocede al paso anterior
  repeatStep: fn,                 // Activa TTS con el texto del paso actual
  finishCooking: fn,              // Registra plato como cocinado y navega a inicio
}
```

---

### 4.4 Custom Hooks (`src/hooks/`)

#### `useDataCatalog.js`
Consume `AppContext` y expone datos filtrados del catálogo para los componentes de pantalla.

```javascript
// Ejemplo de uso en CategoryScreen
const { categories, isLoading, error } = useDataCatalog({ countryId: 'peru' });
const { subcategories } = useDataCatalog({ countryId: 'peru', categoryId: 'criolla' });
```

---

#### `useCookingSession.js`
Gestiona el estado del paso actual en el Modo Cocina y su **persistencia ante interrupciones** (RNF-3.2).

```javascript
// Lógica interna
useEffect(() => {
  // Al cambiar de paso, persistir inmediatamente en localStorage
  StorageService.saveCookingProgress(dishId, currentStepIndex);
}, [currentStepIndex]);

// Al montar: verificar si hay sesión previa guardada
const savedProgress = StorageService.getCookingProgress();
if (savedProgress?.dishId === dishId) {
  setCurrentStepIndex(savedProgress.stepIndex); // Retomar desde donde quedó
}
```

---

#### `useVoiceControl.js`
Hook principal del módulo de voz. Mantiene el micrófono activo mientras el Modo Cocina está abierto y ejecuta acciones según los comandos detectados.

```javascript
// Lógica de matching de comandos
const COMMANDS = {
  next: ['siguiente', 'avanzar', 'próximo', 'adelante'],
  prev: ['anterior', 'regresar', 'atrás'],
  repeat: ['repetir', 'lee', 'leer', 'repite'],
};

// Al recibir resultado del reconocimiento
onSpeechResult(transcript) {
  const text = transcript.toLowerCase().trim();
  if (COMMANDS.next.some(cmd => text.includes(cmd))) goToNext();
  else if (COMMANDS.prev.some(cmd => text.includes(cmd))) goToPrev();
  else if (COMMANDS.repeat.some(cmd => text.includes(cmd))) repeatStep();
  // Si no coincide: descartar silenciosamente (Excepción 3a del CU-03)
}
```

---

### 4.5 Pantallas (`src/screens/`)

Cada `Screen` es un **contenedor**: usa hooks para obtener datos y estado, y delega la visualización a componentes de presentación. No contiene lógica de negocio directa.

| Screen | Ruta | Descripción |
|--------|------|-------------|
| `SplashScreen` | `/` (temporal) | Carga inicial, verifica datos locales |
| `HomeScreen` | `/home` | Categorías + platos más cocinados |
| `CategoryScreen` | `/categoria/:categoryId` | Subcategorías de una categoría |
| `DishListScreen` | `/platos/:categoryId/:subcategoryId` | Grilla de platos |
| `RecipeScreen` | `/receta/:dishId` | Recetario completo (estático + scroll) |
| `CookingScreen` | `/cocinar/:dishId` | Modo Cocina (tarjetas full-screen) |
| `FavoritesScreen` | `/favoritos` | Platos marcados como favoritos |

---

### 4.6 Constantes (`src/constants/`)

#### `voiceCommands.js`
```javascript
export const VOICE_COMMANDS = {
  NEXT:   ['siguiente', 'avanzar', 'próximo', 'adelante'],
  PREV:   ['anterior', 'regresar', 'atrás', 'volver'],
  REPEAT: ['repetir', 'repite', 'lee', 'leer', 'escuchar'],
};
```

#### `storageKeys.js`
```javascript
export const STORAGE_KEYS = {
  FAVORITES:        'app_favorites_v1',
  COOKING_HISTORY:  'app_cooking_history_v1',
  COOKING_PROGRESS: 'app_cooking_progress_v1',
  ANALYTICS_QUEUE:  'app_analytics_queue_v1',
  DEVICE_TOKEN:     'app_device_token_v1',
};
```

#### `routes.js`
```javascript
export const ROUTES = {
  SPLASH:      '/',
  HOME:        '/home',
  CATEGORY:    '/categoria/:categoryId',
  DISH_LIST:   '/platos/:categoryId/:subcategoryId',
  RECIPE:      '/receta/:dishId',
  COOKING:     '/cocinar/:dishId',
  FAVORITES:   '/favoritos',
};
```

---

## 5. Esquema del JSON de Datos

### 5.1 Estructura general

El archivo `src/data/peru.json` sigue la jerarquía: **País → Categorías → Subcategorías → Platos → Ingredientes + Pasos**.

```json
{
  "countryId": "peru",
  "countryName": "Perú",
  "version": "1.0.0",
  "categories": [ ...ver 5.2 ]
}
```

### 5.2 Esquema completo con tipos

```json
{
  "countryId": "string",          // Identificador único del país (slug, ej: "peru")
  "countryName": "string",        // Nombre legible del país
  "version": "string",            // Versión del catálogo (semver)
  "categories": [
    {
      "categoryId": "string",     // Slug único, ej: "criolla"
      "categoryName": "string",   // Nombre legible, ej: "Comida Criolla"
      "categoryIcon": "string",   // Emoji o nombre de ícono, ej: "🍲"
      "description": "string",   // Descripción breve de la categoría
      "subcategories": [
        {
          "subcategoryId": "string",    // Slug único, ej: "sopas"
          "subcategoryName": "string",  // Nombre legible, ej: "Sopas y Caldos"
          "dishes": [
            {
              "dishId": "string",        // ID único global del plato, ej: "lomo-saltado"
              "dishName": "string",      // Nombre del plato
              "imagePath": "string",     // Ruta relativa a assets/images/, ej: "criolla/lomo-saltado.webp"
              "prepTimeMinutes": "number",  // Tiempo total en minutos (entero positivo)
              "servings": "number",      // Porciones (entero positivo)
              "difficulty": "string",    // "facil" | "intermedio" | "avanzado"
              "tags": ["string"],        // Etiquetas opcionales, ej: ["popular", "clasico"]
              "ingredients": [
                {
                  "ingredientId": "string",   // ID único dentro del plato
                  "name": "string",           // Nombre del ingrediente
                  "quantity": "number",       // Cantidad numérica
                  "unit": "string",           // Unidad de medida (ver 5.3)
                  "notes": "string | null"    // Observaciones opcionales, ej: "cortado en tiras"
                }
              ],
              "steps": [
                {
                  "stepId": "number",          // Número del paso (1-based, secuencial)
                  "instruction": "string",     // Texto completo de la instrucción
                  "durationMinutes": "number | null", // Tiempo estimado del paso (puede ser null)
                  "tip": "string | null"       // Consejo opcional para ese paso
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
```

### 5.3 Unidades de medida permitidas (RN-03)

Solo se permiten unidades de medida tradicionales y comerciales de la gastronomía local peruana. No se aceptan abreviaciones técnicas ni nomenclaturas extranjeras.

| Unidad | Descripción | Ejemplo |
|--------|-------------|---------|
| `gramos` | Peso en gramos | `500 gramos` |
| `kilogramos` | Peso en kilogramos | `1 kilogramo` |
| `mililitros` | Volumen en mililitros | `250 mililitros` |
| `litros` | Volumen en litros | `1 litro` |
| `tazas` | Medida volumétrica casera | `2 tazas` |
| `cucharadas` | Medida de cuchara grande | `3 cucharadas` |
| `cucharaditas` | Medida de cuchara pequeña | `1 cucharadita` |
| `unidades` | Piezas contables | `3 unidades` |
| `dientes` | Para ajo | `4 dientes` |
| `atado` | Para hierbas frescas | `1 atado` |
| `chorro` | Cantidad indefinida de líquido | `1 chorro` |
| `pizca` | Cantidad mínima de especia | `1 pizca` |
| `rebanadas` | Para pan u otros | `2 rebanadas` |
| `trozos` | Para carnes o vegetales cortados | `4 trozos` |
| `filetes` | Para pescado | `2 filetes` |

### 5.4 Ejemplo real completo de un plato

```json
{
  "dishId": "lomo-saltado",
  "dishName": "Lomo Saltado",
  "imagePath": "criolla/lomo-saltado.webp",
  "prepTimeMinutes": 30,
  "servings": 4,
  "difficulty": "intermedio",
  "tags": ["popular", "clasico", "criolla"],
  "ingredients": [
    {
      "ingredientId": "ing-001",
      "name": "lomo fino de res",
      "quantity": 600,
      "unit": "gramos",
      "notes": "cortado en tiras de 1 cm"
    },
    {
      "ingredientId": "ing-002",
      "name": "cebolla morada",
      "quantity": 2,
      "unit": "unidades",
      "notes": "cortada en plumas"
    },
    {
      "ingredientId": "ing-003",
      "name": "tomate",
      "quantity": 2,
      "unit": "unidades",
      "notes": "pelado y en gajos"
    },
    {
      "ingredientId": "ing-004",
      "name": "ají amarillo",
      "quantity": 2,
      "unit": "unidades",
      "notes": "sin semillas, en tiras"
    },
    {
      "ingredientId": "ing-005",
      "name": "sillao (soya)",
      "quantity": 3,
      "unit": "cucharadas"
    },
    {
      "ingredientId": "ing-006",
      "name": "vinagre",
      "quantity": 2,
      "unit": "cucharadas"
    },
    {
      "ingredientId": "ing-007",
      "name": "culantro fresco",
      "quantity": 1,
      "unit": "atado",
      "notes": "solo las hojas, picado"
    },
    {
      "ingredientId": "ing-008",
      "name": "papas amarillas",
      "quantity": 500,
      "unit": "gramos",
      "notes": "peladas y fritas en bastones"
    },
    {
      "ingredientId": "ing-009",
      "name": "aceite vegetal",
      "quantity": 1,
      "unit": "chorro"
    },
    {
      "ingredientId": "ing-010",
      "name": "sal y pimienta",
      "quantity": 1,
      "unit": "pizca"
    }
  ],
  "steps": [
    {
      "stepId": 1,
      "instruction": "Sazona las tiras de lomo con sal, pimienta y la mitad del sillao. Deja reposar 10 minutos mientras preparas las verduras.",
      "durationMinutes": 10,
      "tip": "El lomo debe estar a temperatura ambiente para que selle mejor al wok."
    },
    {
      "stepId": 2,
      "instruction": "Calienta el aceite en un wok o sartén grande a fuego muy alto hasta que humee. Agrega el lomo en un solo golpe y sella 2 minutos sin mover para que tome color.",
      "durationMinutes": 2,
      "tip": "El fuego alto es clave. Si el fuego es bajo, el lomo se cocerá en vez de sellarse."
    },
    {
      "stepId": 3,
      "instruction": "Agrega la cebolla y el ají amarillo. Saltea moviendo constantemente durante 2 minutos hasta que la cebolla esté suave pero crujiente.",
      "durationMinutes": 2,
      "tip": null
    },
    {
      "stepId": 4,
      "instruction": "Incorpora el tomate, el resto del sillao y el vinagre. Saltea 1 minuto más. Ajusta sal al gusto.",
      "durationMinutes": 1,
      "tip": "El tomate debe quedar en gajos, no deshacerse."
    },
    {
      "stepId": 5,
      "instruction": "Retira del fuego, agrega las papas fritas calientes y el culantro picado. Mezcla con movimientos envolventes para no romper las papas.",
      "durationMinutes": null,
      "tip": null
    },
    {
      "stepId": 6,
      "instruction": "Sirve inmediatamente con arroz blanco graneado a un costado. El lomo saltado no espera.",
      "durationMinutes": null,
      "tip": "Puedes agregar un huevo frito encima si deseas."
    }
  ]
}
```

### 5.5 Reglas de validación del JSON (RN-02)

Para que un plato sea considerado válido en el catálogo debe cumplir obligatoriamente:

| Campo | Obligatorio | Regla |
|-------|-------------|-------|
| `dishId` | ✅ | Único dentro del archivo, slug sin espacios |
| `dishName` | ✅ | No vacío |
| `imagePath` | ✅ | El archivo `.webp` referenciado debe existir en `assets/images/` |
| `prepTimeMinutes` | ✅ | Entero mayor a 0 |
| `ingredients` | ✅ | Al menos 1 elemento con `quantity` y `unit` válida (ver 5.3) |
| `steps` | ✅ | Al menos 1 elemento con `instruction` no vacía |
| `servings` | ✅ | Entero mayor a 0 |
| `difficulty` | ✅ | Solo valores: `"facil"`, `"intermedio"`, `"avanzado"` |

---

## 6. Arquitectura Offline (Pure Offline)

### 6.1 Capas del sistema offline

```
┌─────────────────────────────────────────────────────────────┐
│  DISPOSITIVO DEL USUARIO (sin internet)                     │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  APLICACIÓN REACT (Bundle instalado)                 │  │
│  │                                                      │  │
│  │  ┌───────────────┐   ┌──────────────────────────┐   │  │
│  │  │  JSON estático│   │  Imágenes WebP (assets/) │   │  │
│  │  │  (peru.json)  │   │  comprimidas             │   │  │
│  │  └───────┬───────┘   └──────────────────────────┘   │  │
│  │          │                                           │  │
│  │          ▼                                           │  │
│  │  ┌───────────────┐                                   │  │
│  │  │  DataService  │ ◄──── Indexación en RAM al inicio │  │
│  │  └───────┬───────┘                                   │  │
│  │          │                                           │  │
│  │          ▼                                           │  │
│  │  ┌───────────────┐   ┌──────────────────────────┐   │  │
│  │  │ React Context │   │  LocalStorage             │   │  │
│  │  │ (estado app)  │   │  (favoritos, historial,   │   │  │
│  │  └───────┬───────┘   │   progreso, cola analyt.) │   │  │
│  │          │           └──────────────────────────┘   │  │
│  │          ▼                                           │  │
│  │  ┌───────────────┐   ┌──────────────────────────┐   │  │
│  │  │  Pantallas    │   │  Web Speech API           │   │  │
│  │  │  (Screens)    │   │  (voz local, sin red)     │   │  │
│  │  └───────────────┘   └──────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
          │ (solo cuando hay red disponible)
          ▼
┌─────────────────────┐
│  Firebase Analytics │  ◄── Cola de eventos acumulados
└─────────────────────┘
```

### 6.2 Estrategia de Service Worker (PWA)

El `vite-plugin-pwa` genera automáticamente un Service Worker que cachea:

| Recurso | Estrategia de caché | Descripción |
|---------|--------------------|-----------| 
| `index.html` | Cache First | Sirve siempre desde caché |
| `*.js`, `*.css` | Cache First | Bundle de la app |
| `*.webp` (imágenes) | Cache First | Imágenes de platos |
| Firebase SDK JS | Stale While Revalidate | Actualiza en segundo plano |

```javascript
// vite.config.js — configuración del Service Worker
import { VitePWA } from 'vite-plugin-pwa';

export default {
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,webp,json}'],
        runtimeCaching: [
          {
            urlPattern: /\.webp$/,
            handler: 'CacheFirst',
            options: { cacheName: 'images-cache', expiration: { maxEntries: 200 } }
          }
        ]
      }
    })
  ]
};
```

### 6.3 Flujo de inicialización offline

```
App.jsx monta
      │
      ▼
AppContext.Provider inicializa
      │
      ├─── Importa peru.json (ya en bundle, sin HTTP)
      │
      ├─── DataService.buildIndex(catalog) → indexa en RAM
      │
      ├─── StorageService.getFavorites() → carga favoritos de localStorage
      │
      ├─── StorageService.getCookingHistory() → carga historial
      │
      ├─── VoiceService.isSupported() → detecta capacidades de voz
      │
      └─── AnalyticsService.initNetworkListener() → escucha eventos de red
                │
                └── Si hay red: flushQueue() → envía eventos acumulados
```

### 6.4 Comportamiento ante pérdida de red

| Función | Sin red | Con red |
|---------|---------|---------|
| Navegar por categorías | ✅ Funciona (datos en RAM) | ✅ Funciona |
| Ver receta completa | ✅ Funciona | ✅ Funciona |
| Modo Cocina (tarjetas) | ✅ Funciona | ✅ Funciona |
| Control por voz | ✅ Funciona (motor local del SO) | ✅ Funciona |
| TTS (lectura en voz alta) | ✅ Funciona (motor nativo) | ✅ Funciona |
| Favoritos y historial | ✅ Funciona (localStorage) | ✅ Funciona |
| Registrar evento analytics | ⏳ Se encola en localStorage | ✅ Se envía de inmediato |
| Vaciar cola de analytics | ❌ Espera conectividad | ✅ Se vacía automáticamente |

---

## 7. Sistema de Almacenamiento Local

### 7.1 Estructura de datos en LocalStorage

Todas las claves siguen el patrón `app_{nombre}_v{version}` para facilitar migraciones futuras.

#### Clave: `app_favorites_v1`
```json
["lomo-saltado", "aji-de-gallina", "ceviche-clasico"]
```
Array de `dishId` únicos (strings). Sin duplicados (RN-04). Máximo esperado: ~50 platos.

---

#### Clave: `app_cooking_history_v1`
```json
{
  "lomo-saltado": 5,
  "aji-de-gallina": 2,
  "arroz-chaufa": 1
}
```
Objeto `{dishId: conteoDeVeces}`. Solo se incrementa cuando el usuario **completa el último paso** del Modo Cocina (RN-05).

---

#### Clave: `app_cooking_progress_v1`
```json
{
  "dishId": "aji-de-gallina",
  "stepIndex": 3,
  "savedAt": 1718000000000
}
```
Se escribe **síncronamente** cada vez que cambia el paso (RNF-3.2). Al abrir la app, si existe esta clave, se ofrece al usuario reanudar. Se limpia al terminar la receta o al descartarla.

---

#### Clave: `app_analytics_queue_v1`
```json
[
  {
    "event": "dish_opened",
    "params": { "dishId": "lomo-saltado", "categoryId": "criolla" },
    "timestamp": 1718000000000
  },
  {
    "event": "category_visited",
    "params": { "categoryId": "chifa" },
    "timestamp": 1718000100000
  }
]
```
Array FIFO de eventos pendientes de envío. Se vacía al sincronizar con Firebase.

---

#### Clave: `app_device_token_v1`
```json
"a3f7b2c1-9d4e-48f0-b5a6-2e1d7c8f9012"
```
UUID v4 generado una sola vez en el primer arranque. Completamente anónimo. Nunca contiene datos personales (RNF-4.1). Usado como `device_id` en los eventos de Firebase.

---

### 7.2 Límites y consideraciones de almacenamiento

| Dato | Tamaño estimado | % del límite (5 MB) |
|------|----------------|---------------------|
| Favoritos (50 platos) | ~1 KB | < 0.1% |
| Historial (50 platos) | ~1 KB | < 0.1% |
| Progreso actual | ~0.2 KB | < 0.1% |
| Cola analytics (1000 eventos) | ~50 KB | ~1% |
| **Total estimado** | **~53 KB** | **~1%** |

LocalStorage tiene un límite de ~5 MB. La app está muy por debajo de ese límite.

---

## 8. Flujos de Navegación por Pantalla

### 8.1 Mapa general de navegación

```
┌─────────────┐
│ SplashScreen│  (duración: 1.5s o hasta que el JSON esté indexado)
└──────┬──────┘
       │
       ▼
┌─────────────────────────────────────────────────────────┐
│                    HomeScreen                           │
│  • Grid de categorías (Criolla, Chifa, Sierra, Selva…)  │
│  • Sección "Platos más cocinados" (si existen)         │
│  • Barra de navegación inferior (Inicio | Favoritos)   │
└────────────────────────┬────────────────────────────────┘
          │                              │
          │ tap en categoría             │ tap en plato del historial
          ▼                              │
┌─────────────────┐                     │
│ CategoryScreen  │                     │
│  • Nombre de    │                     │
│    categoría    │                     │
│  • Lista de     │                     │
│    subcategorías│                     │
└────────┬────────┘                     │
         │ tap en subcategoría          │
         ▼                              │
┌─────────────────┐                     │
│ DishListScreen  │                     │
│  • Grid de      │                     │
│    platos con   │                     │
│    imagen WebP  │                     │
│  • Nombre plato │                     │
└────────┬────────┘                     │
         │ tap en plato                 │
         └──────────────┬───────────────┘
                        ▼
             ┌─────────────────────┐
             │    RecipeScreen     │
             │  Vista estática     │
             │  • Header + imagen  │
             │  • Tiempo + porcs.  │
             │  • Ingredientes     │
             │  • Pasos numerados  │
             │  • [Entrar a Modo   │
             │    Cocina] (CTA)    │
             └──────────┬──────────┘
                        │ tap CTA
                        ▼
             ┌─────────────────────┐
             │   CookingScreen     │
             │  Modo Cocina        │
             │  • Tarjeta full-    │
             │    screen paso a    │
             │    paso             │
             │  • Control por voz  │
             │  • Progreso visual  │
             └──────────┬──────────┘
                        │ último paso → "Terminar"
                        ▼
                  ┌─────────────┐
                  │ HomeScreen  │ ◄── +1 en historial del plato
                  └─────────────┘

Flujo alternativo desde BottomNav:
HomeScreen ◄──► FavoritesScreen
```

---

### 8.2 SplashScreen

**Ruta:** `/`  
**Duración:** 1.5 segundos o hasta que `AppContext` termina de inicializarse

**Responsabilidades:**
- Mostrar logo/ícono de la app con animación de entrada
- Esperar que `DataService.buildIndex()` termine (operación síncrona sobre JSON local, < 50ms)
- Verificar si existe un `cooking_progress` guardado (sesión interrumpida)
- Redirigir a `HomeScreen` automáticamente

**Flujo detallado:**
```
Montar SplashScreen
       │
       ├─── mostrar logo animado
       │
       ├─── AppContext inicializa datos (< 50ms)
       │
       ├─── ¿Existe app_cooking_progress_v1?
       │         │ SÍ
       │         ▼
       │    Guardar dishId + stepIndex en estado local
       │    (se mostrará el diálogo de reanudación en HomeScreen)
       │
       └─── setTimeout(1500ms) → navegar a /home
```

**Componentes usados:**
- Ningún componente complejo, solo CSS de animación y logo SVG

**Requerimientos cubiertos:**
- HU-07 (carga automática del catálogo de Perú)
- HU-09 (detección de sesión interrumpida al iniciar)

---

### 8.3 HomeScreen

**Ruta:** `/home`  
**RF cubiertos:** RF-1.1, RF-1.2, RF-4.3  
**RNF cubiertos:** RNF-1.1, RNF-2.1, RNF-2.2

**Responsabilidades:**
- Listar categorías del país activo (Perú) leyendo datos del contexto
- Mostrar sección "Platos más cocinados" (si `cookingHistory` no está vacío)
- Mostrar diálogo de reanudación si hay una sesión de Modo Cocina guardada
- Navegar a `CategoryScreen` al tocar una categoría

**Flujo detallado:**
```
HomeScreen monta
       │
       ├─── useDataCatalog({ countryId: 'peru' }) → categories[]
       │
       ├─── useCookingHistory() → historial ordenado por frecuencia
       │
       ├─── ¿pendingResume existe en contexto? (de SplashScreen)
       │         │ SÍ
       │         ▼
       │    Mostrar Modal: "Continuás cocinando [nombre plato]?"
       │         ├── "Sí" → navegar a /cocinar/:dishId (stepIndex guardado)
       │         └── "No" → limpiar progress + descartar modal
       │
       ├─── Renderizar grilla de CategoryCard (cols: 2 en móvil)
       │
       └─── Si historial > 0: renderizar "Platos más cocinados"
                  ordenados por cookCount DESC
```

**Estado local del componente:**
```javascript
const [showResumeDialog, setShowResumeDialog] = useState(false);
const [pendingResume, setPendingResume] = useState(null);
```

**Estructura visual:**

```
┌─────────────────────────────────────┐
│  🍽️ App de Cocina Peruana           │
│  "¿Qué cocinamos hoy?"              │
├─────────────────────────────────────┤
│  CATEGORÍAS                         │
│  ┌──────────┐  ┌──────────┐        │
│  │ 🍲       │  │ 🥢       │        │
│  │ Criolla  │  │  Chifa   │        │
│  └──────────┘  └──────────┘        │
│  ┌──────────┐  ┌──────────┐        │
│  │ 🌿       │  │ ⛰️       │        │
│  │  Selva   │  │  Sierra  │        │
│  └──────────┘  └──────────┘        │
├─────────────────────────────────────┤
│  TUS PLATOS MÁS COCINADOS           │
│  ┌──────────────────────────────┐   │
│  │ Lomo Saltado  ×5  ──────────►│   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ Ají de Gallina  ×2  ────────►│   │
│  └──────────────────────────────┘   │
├─────────────────────────────────────┤
│  [🏠 Inicio]    [❤️ Favoritos]      │
└─────────────────────────────────────┘
```

---

### 8.4 CategoryScreen

**Ruta:** `/categoria/:categoryId`  
**RF cubiertos:** RF-1.3  
**RNF cubiertos:** RNF-1.1

**Responsabilidades:**
- Mostrar el nombre de la categoría seleccionada
- Listar todas las subcategorías asociadas
- Navegar a `DishListScreen` al tocar una subcategoría

**Flujo detallado:**
```
CategoryScreen monta con { categoryId } del route param
       │
       ├─── useDataCatalog({ countryId: 'peru', categoryId })
       │         └── DataService.getSubcategories('peru', categoryId)
       │             → subcategories[] desde índice en RAM (< 100ms)
       │
       ├─── Renderizar header con nombre y descripción de la categoría
       │
       ├─── Renderizar SubcategoryList (lista vertical con íconos)
       │
       └─── tap en subcategoría → navigate('/platos/:categoryId/:subcategoryId')
```

**Estructura visual:**

```
┌─────────────────────────────────────┐
│  ← Criolla                          │
│  La cocina clásica peruana          │
├─────────────────────────────────────┤
│  🍜  Sopas y Caldos               ► │
│  🍳  Platos de Fondo              ► │
│  🐟  Ceviches y Tiraditos         ► │
│  🍟  Frituras y Snacks            ► │
│  🥗  Ensaladas                    ► │
│  🥪  Sánguches                    ► │
│  🍮  Postres                      ► │
│  🥤  Bebidas                      ► │
└─────────────────────────────────────┘
```

---

### 8.5 DishListScreen

**Ruta:** `/platos/:categoryId/:subcategoryId`  
**RF cubiertos:** RF-1.4  
**RNF cubiertos:** RNF-1.1, RNF-1.3

**Responsabilidades:**
- Mostrar la grilla de platos de la subcategoría seleccionada
- Cada `DishCard` muestra imagen WebP + nombre + botón de favorito
- Navegar a `RecipeScreen` al tocar un plato
- Registrar evento analytics `dish_opened`

**Flujo detallado:**
```
DishListScreen monta con { categoryId, subcategoryId }
       │
       ├─── useDataCatalog({ countryId, categoryId, subcategoryId })
       │         └── DataService.getDishes(...) → dishes[]
       │
       ├─── useFavorites() → para estado del corazón en cada DishCard
       │
       ├─── useAnalytics() → para trackear visita a la subcategoría
       │         └── trackEvent('subcategory_visited', { categoryId, subcategoryId })
       │
       ├─── Renderizar grilla 2 columnas de DishCard
       │
       └─── tap en DishCard:
                 ├── trackEvent('dish_opened', { dishId, categoryId })
                 └── navigate('/receta/:dishId')
```

**Estructura visual:**

```
┌─────────────────────────────────────┐
│  ← Sopas y Caldos                   │
├─────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  │
│  │ [imagen]    │  │ [imagen]    │  │
│  │ Aguadito    │  │ Chupe de    │  │
│  │ de Pollo  ❤️│  │ Camarones ❤️│  │
│  └─────────────┘  └─────────────┘  │
│  ┌─────────────┐  ┌─────────────┐  │
│  │ [imagen]    │  │ [imagen]    │  │
│  │ Parihuela ❤️│  │ Sopa a la  │  │
│  │             │  │ Minuta    ❤️│  │
│  └─────────────┘  └─────────────┘  │
└─────────────────────────────────────┘
```

---

### 8.6 RecipeScreen

**Ruta:** `/receta/:dishId`  
**RF cubiertos:** RF-2.1, RF-2.2, RF-4.1, RF-4.2  
**RNF cubiertos:** RNF-2.1, RNF-2.2

**Responsabilidades:**
- Renderizar la ficha técnica completa del plato en scroll vertical
- Permitir marcar/desmarcar como favorito
- Mostrar botón CTA para entrar al Modo Cocina

**Flujo detallado:**
```
RecipeScreen monta con { dishId }
       │
       ├─── useDataCatalog → DataService.getDishById(dishId) → dish
       │
       ├─── useFavorites() → isFavorite(dishId) → estado del corazón
       │
       ├─── useAnalytics() → trackEvent('recipe_viewed', { dishId })
       │
       ├─── Renderizar:
       │    ├── RecipeHeader (imagen grande + nombre + tiempo + porciones)
       │    ├── FavoriteButton (toggle persistido en localStorage)
       │    ├── Sección ingredientes (IngredientList con cantidad y unidad)
       │    └── Sección pasos (StepList, numerados, texto completo)
       │
       └─── tap [🧑‍🍳 Entrar a Modo Cocina]:
                 ├── trackEvent('cooking_mode_started', { dishId })
                 └── navigate('/cocinar/:dishId')
```

**Estructura visual:**

```
┌─────────────────────────────────────┐
│  ← Volver              ❤️ Favorito  │
├─────────────────────────────────────┤
│  [IMAGEN GRANDE DEL PLATO]          │
│                                     │
│  Lomo Saltado                       │
│  ⏱ 30 min  · 👥 4 porciones         │
│  ⚡ Intermedio                       │
├─────────────────────────────────────┤
│  INGREDIENTES                       │
│  • 600 gramos de lomo fino de res   │
│  • 2 unidades de cebolla morada     │
│  • 3 cucharadas de sillao (soya)    │
│  • ...                              │
├─────────────────────────────────────┤
│  PREPARACIÓN                        │
│  1. Sazona las tiras de lomo con    │
│     sal, pimienta y la mitad del    │
│     sillao. Deja reposar 10 min...  │
│  2. Calienta el aceite en un wok... │
│  ...                                │
├─────────────────────────────────────┤
│  ┌─────────────────────────────┐   │
│  │ 🧑‍🍳  Entrar a Modo Cocina   │   │
│  └─────────────────────────────┘   │
└─────────────────────────────────────┘
```

---

### 8.7 CookingScreen

**Ruta:** `/cocinar/:dishId`  
**RF cubiertos:** RF-2.3, RF-3.1, RF-3.2, RF-3.3, RF-3.4, RF-4.3  
**RNF cubiertos:** RNF-1.2, RNF-2.2, RNF-2.3, RNF-3.1, RNF-3.2, RNF-4.2

Esta es la pantalla más compleja. Gestiona tarjetas animadas, control por voz, TTS y persistencia del progreso.

**Responsabilidades:**
- Mostrar un paso por tarjeta a pantalla completa (modo vertical bloqueado)
- Responder a swipe horizontal y comandos de voz
- Activar TTS al comando "Repetir" o tap en botón de audio
- Persistir el paso actual en localStorage síncronamente
- Registrar plato como "cocinado" al llegar al último paso

**Flujo detallado:**
```
CookingScreen monta con { dishId }
       │
       ├─── CookingContext.Provider inicializa:
       │    ├── getDishById(dishId) → dish (pasos completos)
       │    ├── getCookingProgress() → ¿hay paso guardado?
       │    │        └── SÍ: setCurrentStepIndex(savedStepIndex)
       │    │        └── NO: setCurrentStepIndex(0)
       │    ├── bloquear orientación: screen.orientation.lock('portrait')
       │    └── VoiceService.startListening(handleVoiceCommand)
       │
       ├─── CICLO DE INTERACCIÓN:
       │    │
       │    ├── Usuario desliza izquierda / dice "Siguiente" / tap botón →
       │    │        goToNext()
       │    │        ├── currentStepIndex < totalSteps-1 ?
       │    │        │    └── SÍ: setCurrentStepIndex(i + 1)
       │    │        │         └── StorageService.saveCookingProgress(dishId, i+1)
       │    │        │    └── NO: ya está en el último paso (no avanza más)
       │    │        └── Animación: slide de salida izquierda + entrada derecha
       │    │
       │    ├── Usuario desliza derecha / dice "Anterior" / tap botón →
       │    │        goToPrev()
       │    │        ├── currentStepIndex > 0 ?
       │    │        │    └── SÍ: setCurrentStepIndex(i - 1)
       │    │        │    └── NO: ya está en el primer paso
       │    │        └── Animación: slide de salida derecha + entrada izquierda
       │    │
       │    └── Usuario dice "Repetir" / tap botón audio →
       │             repeatStep()
       │             └── VoiceService.speak(steps[currentStepIndex].instruction)
       │
       ├─── ÚLTIMO PASO:
       │    ├── CookingProgress muestra "Último paso"
       │    ├── Botón "Terminar Receta" reemplaza al botón "Siguiente"
       │    └── tap "Terminar":
       │             ├── StorageService.incrementCookCount(dishId)
       │             ├── StorageService.clearCookingProgress()
       │             ├── trackEvent('recipe_completed', { dishId })
       │             └── navigate('/home')
       │
       └─── AL DESMONTAR (navegación atrás / minimizar app):
                 ├── VoiceService.stopListening()
                 ├── VoiceService.cancelSpeaking()
                 └── screen.orientation.unlock()
                 (el progreso ya está guardado síncronamente en localStorage)
```

**Gestión de errores de voz (Excepción 3b del CU-03):**
```
CookingScreen monta
       │
       ├── VoiceService.isSupported() === false ?
       │         └── isVoiceSupported = false en CookingContext
       │              └── Componente VoiceIndicator muestra estado "no disponible"
       │              └── CookingNavButtons se muestran con mayor prominencia visual
       │
       └── SpeechRecognition falla en runtime:
                 └── Silenciar error + desactivar micrófono
                 └── Mostrar botones táctiles automáticamente (degradación elegante)
```

**Estructura visual:**

```
┌─────────────────────────────────────┐
│  ← Lomo Saltado     Paso 2 de 6    │
│  ████████░░░░░░░░ 33%               │
├─────────────────────────────────────┤
│                                     │
│                                     │
│                                     │
│   Calienta el aceite en un wok      │
│   o sartén grande a fuego muy       │
│   alto hasta que humee. Agrega      │
│   el lomo en un solo golpe y        │
│   sella 2 minutos sin mover         │
│   para que tome color.              │
│                                     │
│   💡 El fuego alto es clave.         │
│   Si el fuego es bajo, el lomo      │
│   se cocerá en vez de sellarse.     │
│                                     │
│                                     │
│                                     │
├─────────────────────────────────────┤
│  [◄ Anterior]  [🔊 Escuchar]  [Siguiente ►]│
│                                     │
│  🎤 Escuchando...                   │
└─────────────────────────────────────┘
```

---

### 8.8 FavoritesScreen

**Ruta:** `/favoritos`  
**RF cubiertos:** RF-4.1, RF-4.2  
**RNF cubiertos:** RNF-3.1

**Responsabilidades:**
- Mostrar todos los platos marcados como favoritos
- Permitir acceso directo a la receta
- Permitir quitar de favoritos desde esta pantalla

**Flujo detallado:**
```
FavoritesScreen monta
       │
       ├─── useFavorites() → favorites (array de dishIds)
       │
       ├─── Por cada dishId: DataService.getDishById(dishId) → dish
       │
       ├─── ¿favorites.length === 0?
       │         └── Mostrar EmptyState: "Aún no tienes favoritos"
       │
       └─── Renderizar lista de DishCard
                 └── tap: navigate('/receta/:dishId')
```

---

## 9. Módulo de Voz (Speech API)

### 9.1 Reconocimiento de voz (SpeechRecognition)

```javascript
// src/services/VoiceService.js — fragmento de implementación
class VoiceService {
  constructor() {
    this.recognition = null;
    this.synthesis = window.speechSynthesis;
    this._isSupported = 'SpeechRecognition' in window ||
                        'webkitSpeechRecognition' in window;
  }

  init() {
    if (!this._isSupported) return false;
    const SpeechRecognition = window.SpeechRecognition ||
                              window.webkitSpeechRecognition;
    this.recognition = new SpeechRecognition();
    this.recognition.continuous = true;      // Escucha continua
    this.recognition.interimResults = false; // Solo resultados finales
    this.recognition.lang = 'es-PE';         // Español peruano
    this.recognition.maxAlternatives = 1;
    return true;
  }

  startListening(onResult) {
    if (!this.recognition) return;
    this.recognition.onresult = (event) => {
      const transcript = event.results[
        event.results.length - 1
      ][0].transcript.toLowerCase().trim();
      onResult(transcript); // El hook decide qué hacer con el texto
    };
    // Error silencioso: si falla, no lanza alerta al usuario
    this.recognition.onerror = () => {};
    this.recognition.onend = () => {
      // Reiniciar automáticamente si el SO corta el micrófono
      if (this._shouldRestart) this.recognition.start();
    };
    this._shouldRestart = true;
    this.recognition.start();
  }

  stopListening() {
    this._shouldRestart = false;
    this.recognition?.stop();
  }
}
```

### 9.2 Text-to-Speech (SpeechSynthesis)

```javascript
speak(text, lang = 'es-PE') {
  if (!this.synthesis) return;
  this.synthesis.cancel(); // Cancela cualquier dictado previo
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.9;   // Velocidad ligeramente reducida para adultos mayores
  utterance.pitch = 1.0;
  utterance.volume = 1.0;
  this.synthesis.speak(utterance);
}

cancelSpeaking() {
  this.synthesis?.cancel();
}
```

### 9.3 Ciclo de vida del micrófono en Modo Cocina

```
CookingScreen monta
      │ useEffect([])
      ▼
VoiceService.startListening(handleCommand)
      │
      │ (micrófono activo mientras la pantalla está montada)
      │
      ├── Usuario habla → onresult → handleCommand(transcript)
      │         ├── match 'siguiente' → goToNext()
      │         ├── match 'anterior' → goToPrev()
      │         ├── match 'repetir' → repeatStep()
      │         └── sin match → ignorar silenciosamente
      │
CookingScreen desmonta (back / minimize / terminar)
      │ useEffect cleanup
      ▼
VoiceService.stopListening()
VoiceService.cancelSpeaking()
```

### 9.4 Timeout del micrófono (Recomendación 15.2)

```javascript
// src/hooks/useVoiceControl.js — manejo del timeout
const SILENCE_TIMEOUT_MS = 30000; // 30 segundos de silencio

useEffect(() => {
  let silenceTimer;

  const resetTimer = () => {
    clearTimeout(silenceTimer);
    silenceTimer = setTimeout(() => {
      VoiceService.stopListening();
      // Mostrar botón "Reactivar micrófono" para no gastar batería
      setIsListening(false);
    }, SILENCE_TIMEOUT_MS);
  };

  VoiceService.startListening((transcript) => {
    resetTimer();
    handleCommand(transcript);
  });
  resetTimer();

  return () => {
    clearTimeout(silenceTimer);
    VoiceService.stopListening();
  };
}, []);
```

---

## 10. Módulo de Analíticas (Firebase)

### 10.1 Eventos definidos

| Evento | Cuándo se dispara | Parámetros |
|--------|-------------------|------------|
| `app_opened` | Al abrir la app | `{ countryId }` |
| `category_visited` | Al entrar a una categoría | `{ categoryId }` |
| `subcategory_visited` | Al entrar a una subcategoría | `{ categoryId, subcategoryId }` |
| `dish_opened` | Al abrir la ficha de un plato | `{ dishId, categoryId }` |
| `recipe_viewed` | Al ver la receta completa | `{ dishId }` |
| `cooking_mode_started` | Al entrar al Modo Cocina | `{ dishId }` |
| `cooking_mode_exited` | Al salir antes de terminar | `{ dishId, lastStep }` |
| `recipe_completed` | Al terminar todos los pasos | `{ dishId }` |
| `favorite_added` | Al marcar como favorito | `{ dishId }` |
| `favorite_removed` | Al desmarcar favorito | `{ dishId }` |
| `voice_command_used` | Al usar comando de voz | `{ command, dishId }` |
| `tts_activated` | Al activar lectura en voz alta | `{ dishId, stepIndex }` |

### 10.2 Configuración Firebase (solo Analytics)

```javascript
// src/services/AnalyticsService.js
import { initializeApp } from 'firebase/app';
import { getAnalytics, logEvent } from 'firebase/analytics';

// Configuración desde variables de entorno (.env)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app); // Solo se inicializa si hay red
```

---

## 11. Requerimientos Funcionales — Mapa de Implementación

| RF | Descripción | Archivo(s) responsable(s) | Estado MVP |
|----|-------------|--------------------------|------------|
| RF-1.1 | Seleccionar país | `AppContext.jsx`, `DataService.js` | ✅ Obligatorio |
| RF-1.2 | Filtrar por categoría | `HomeScreen`, `DataService.getCategories()` | ✅ Obligatorio |
| RF-1.3 | Filtrar por subcategoría | `CategoryScreen`, `DataService.getSubcategories()` | ✅ Obligatorio |
| RF-1.4 | Visualizar lista de platos | `DishListScreen`, `DishCard` | ✅ Obligatorio |
| RF-2.1 | Vista de recetario completo | `RecipeScreen`, `IngredientList`, `StepList` | ✅ Obligatorio |
| RF-2.2 | Conmutador a Modo Cocina | `EnterCookingButton`, `RecipeScreen` | ✅ Obligatorio |
| RF-2.3 | Interfaz Modo Cocina tarjetas | `CookingScreen`, `CookingCard`, `CookingContext` | ✅ Obligatorio |
| RF-3.1 | Activación micrófono en cocina | `useVoiceControl.js`, `VoiceService.js` | ✅ Obligatorio |
| RF-3.2 | Comando "Siguiente" | `useVoiceControl.js`, `voiceCommands.js` | ✅ Obligatorio |
| RF-3.3 | Comando "Anterior" | `useVoiceControl.js`, `voiceCommands.js` | ✅ Obligatorio |
| RF-3.4 | Comando "Repetir" (TTS) | `useTTS.js`, `VoiceService.speak()` | ✅ Obligatorio |
| RF-4.1 | Marcado de favoritos | `FavoriteButton`, `useFavorites.js` | ✅ Obligatorio |
| RF-4.2 | Persistencia de favoritos | `StorageService.addFavorite()` | ✅ Obligatorio |
| RF-4.3 | Historial platos cocinados | `useCookingHistory.js`, `StorageService.incrementCookCount()` | ✅ Obligatorio |
| RF-5.1 | Registro anónimo de eventos | `AnalyticsService.trackEvent()` | ✅ Obligatorio |
| RF-5.2 | Sincronización asíncrona | `AnalyticsService.flushQueue()`, listener `online` | ✅ Obligatorio |

---

## 12. Requerimientos No Funcionales — Mapa de Implementación

| RNF | Descripción | Implementación técnica | Verificación |
|-----|-------------|----------------------|--------------|
| RNF-1.1 | Transiciones < 100ms | DataService indexa en RAM; React no hace fetch HTTP | Medir con Performance API en build |
| RNF-1.2 | Latencia voz < 300ms | `recognition.interimResults = false` + match O(n) simple | Medir con timestamps en handleCommand |
| RNF-1.3 | Bundle ≤ 45 MB | Imágenes WebP comprimidas con `imagemin-webp`; tree-shaking Firebase modular | `du -sh dist/` en pipeline de build |
| RNF-2.1 | Contraste WCAG AA (4.5:1) | Variables CSS de colores verificadas en `variables.css` | axe DevTools en build |
| RNF-2.2 | Tipografía dinámica ≥ 20pt | `CookingCard.module.css` usa `min(20pt, 5vw)` + responde a SO | Test manual con configuración de accesibilidad del SO |
| RNF-2.3 | Modo Cocina solo portrait | `screen.orientation.lock('portrait')` en `CookingScreen` | Test físico en dispositivo |
| RNF-3.1 | 100% funciones offline sin red | Service Worker + JSON en bundle + localStorage | Test en modo avión |
| RNF-3.2 | Persistencia ante fallos | `useCookingSession` guarda en cada cambio de paso | Simular cierre forzado en DevTools |
| RNF-4.1 | Sin datos personales | Sin campos de usuario en ningún formulario ni storage | Auditoría de `localStorage` keys |
| RNF-4.2 | Audio no grabado ni transmitido | `SpeechRecognition` procesa solo en RAM del dispositivo; sin `continuous=false` persistencia | Revisión de código + test de red (no debe haber peticiones de audio) |
| RNF-5.1 | Android ≥ 8.0 / iOS ≥ 15.0 | Targets definidos en `browserslist` de `package.json` | Test en dispositivos físicos o emuladores |

---

## 13. Convenciones y Reglas de Código

### 13.1 Nombrado de archivos

| Tipo | Convención | Ejemplo |
|------|-----------|---------|
| Componentes React | PascalCase + carpeta propia | `DishCard/DishCard.jsx` |
| CSS Modules | PascalCase + `.module.css` | `DishCard.module.css` |
| Hooks | camelCase con prefijo `use` | `useVoiceControl.js` |
| Servicios | PascalCase con sufijo `Service` | `DataService.js` |
| Contextos | PascalCase con sufijo `Context` | `CookingContext.jsx` |
| Constantes | camelCase | `voiceCommands.js` |
| Utilidades | camelCase | `formatTime.js` |

### 13.2 Estructura de un componente

```jsx
// Imports externos primero, internos después
import { useState, useEffect } from 'react';
import clsx from 'clsx';

import { useDataCatalog } from '../../hooks/useDataCatalog';
import Button from '../common/Button/Button';

import styles from './DishCard.module.css';

// PropTypes documentados
DishCard.propTypes = {
  dishId: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
};

// Componente funcional con destructuring de props
function DishCard({ dishId, onPress }) {
  // 1. Hooks de estado
  // 2. Hooks de contexto/datos
  // 3. Efectos
  // 4. Handlers
  // 5. Render (sin lógica compleja)

  return (
    <div className={styles.card} onClick={onPress}>
      {/* ... */}
    </div>
  );
}

export default DishCard;
```

### 13.3 Reglas del JSON del catálogo

1. Todo `dishId` debe ser un slug en kebab-case, único en el archivo
2. Toda `imagePath` debe referenciar un archivo `.webp` que exista en `assets/images/`
3. Las unidades de medida solo pueden ser las definidas en la sección 5.3
4. Ningún campo obligatorio puede ser `null` o cadena vacía
5. Los `stepId` deben ser secuenciales empezando desde 1
6. `prepTimeMinutes` debe ser mayor a 0

### 13.4 Scripts de npm disponibles

```json
{
  "scripts": {
    "dev":        "vite",
    "build":      "vite build",
    "preview":    "vite preview",
    "lint":       "eslint src --ext .js,.jsx",
    "format":     "prettier --write src/",
    "validate-json": "node scripts/validateCatalog.js",
    "compress-images": "node scripts/compressWebP.js"
  }
}
```

> **`validate-json`**: Script utilitario que valida que todos los platos del JSON cumplan con el esquema (RN-02) antes de hacer build. Falla si algún plato tiene campos obligatorios vacíos o unidades de medida no permitidas.

> **`compress-images`**: Convierte automáticamente todas las imágenes en `src/assets/images/` a WebP con pérdida controlada (calidad 85%). Se ejecuta antes del build en el pipeline de CI.

---

*Documentación generada para la Fase MVP / Beta v1.0.0*  
*Última actualización: Junio 2025*  
*Autor: Plan de trabajo — App de Cocina Peruana*