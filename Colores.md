# Guía de Identidad Visual y Accesibilidad: Paleta de Colores

Este documento detalla la selección cromática para la aplicación móvil. La paleta ha sido diseñada bajo un enfoque **intergeneracional y gastronómico**, asegurando una estética moderna para usuarios jóvenes y un entorno de alta legibilidad, bajo reflejo y máximo contraste (conforme a la norma **WCAG AA**) para adultos mayores.

---

## 1. Colores de Fondo (Base del Sistema)
Para mitigar la fatiga visual y el encandilamiento provocado por las pantallas móviles en entornos de cocina, se descarta el uso de blanco puro como fondo general, sustituyéndolo por tonos crema y beige que actúan como filtros de luz natural.

| Elemento | Código HEX | Muestra Visual | Propósito UX |
| :--- | :--- | :--- | :--- |
| **Fondo Principal App** | `#F5F2EB` | `■` Beige Claro | Base de la aplicación; reduce el brillo y la fatiga visual. |
| **Fondo Alternativo** | `#FDFBF7` | `■` Crema Suave | Usado en secciones secundarias o fondos de listas. |
| **Tarjetas (Cards)** | `#FFFFFF` | `■` Blanco Puro | Exclusivo para el cuerpo de las tarjetas del "Modo Cocina" para generar separación de capas. |

---

## 2. Tipografía y Contraste (Lectura Avanzada)
Queda prohibido el uso de grises claros para textos informativos. Se emplean tintas oscuras de base cálida para garantizar un contraste nítido con el fondo beige.

* **Texto Principal / Títulos / Instrucciones:** `#2D2621` (Marrón Chocolate Oscuro)
    * *Uso:* Títulos de platos, ingredientes y descripción gigante de los pasos en el Modo Cocina.
* **Texto Secundario / Metadatos:** `#1E293B` (Gris Pizarra Oscuro)
    * *Uso:* Tiempos de preparación, etiquetas de categorías y textos de soporte.

---

## 3. Colores de Acción (Botones y Accesibilidad)
Los componentes interactivos utilizan la psicología del color aplicada a la gastronomía (estimulación del apetito) y la psicología de la accesibilidad (calma y asistencia).

### ├─ Botón de Acción Principal (CTA)
* **Color:** `#E05A36` (Naranja Terracota / Ladrillo)
* **Color de Texto:** `#FFFFFF` (Blanco)
* *Uso:* Botón gigante "Entrar a Modo Cocina" y botón "Siguiente". Rompe visualmente la pantalla y guía al usuario al flujo principal.

### ├─ Botón de Asistencia y Voz (Accesibilidad)
* **Color:** `#2A7B5F` (Verde Oliva / Pino Suave)
* **Color de Texto:** `#FFFFFF` (Blanco)
* *Uso:* Botones de "Activar Micrófono" (SpeechRecognition) y "Leer Paso" (SpeechSynthesis). El verde transmite control, seguridad y ayuda.

### └─ Botones Secundarios o de Navegación Pasiva
* **Color:** `#78350F` (Marrón Tierra Oscuro) o bordes delineados (*outlined*) sobre el fondo beige.
* **Color de Texto:** `#2D2621`
* *Uso:* Botón "Anterior", "Regresar" o agregar a "Favoritos".

---

## 4. Matriz de Combinación y Cumplimiento WCAG

Para asegurar el desarrollo correcto en los componentes de React usando Tailwind CSS, se deben respetar estrictamente las siguientes combinaciones de fondo y texto:

```html
<div class="bg-[#FFFFFF] p-6 rounded-3xl shadow-sm">
  <p class="text-[#2D2621] text-2xl font-bold">1. Corta la cebolla en cuadritos...</p>
</div>

<button class="bg-[#E05A36] text-[#FFFFFF] font-bold py-4 px-8 rounded-2xl text-xl">
  Siguiente Paso
</button>

<button class="bg-[#2A7B5F] text-[#FFFFFF] font-bold py-4 px-6 rounded-2xl flex items-center">
  🎤 Escuchando...
</button>