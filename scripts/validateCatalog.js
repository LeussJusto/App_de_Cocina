import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const VALID_DIFFICULTIES = ['facil', 'intermedio', 'avanzado'];

const VALID_UNITS = [
  'gramos', 'kilogramos', 'mililitros', 'litros',
  'tazas', 'cucharadas', 'cucharaditas', 'unidades',
  'dientes', 'atado', 'chorro', 'pizca', 'rebanadas',
  'trozos', 'filetes'
];

let errors = [];
let warnings = [];

function validate() {
  const jsonPath = resolve(__dirname, '..', 'src', 'data', 'peru.json');

  if (!existsSync(jsonPath)) {
    console.error('ERROR: No se encuentra src/data/peru.json');
    process.exit(1);
  }

  const raw = readFileSync(jsonPath, 'utf-8');
  let catalog;

  try {
    catalog = JSON.parse(raw);
  } catch (err) {
    console.error('ERROR: JSON inválido:', err.message);
    process.exit(1);
  }

  if (!catalog.countryId || !catalog.countryName) {
    errors.push('Falta countryId o countryName en la raíz');
  }

  if (!catalog.version) {
    warnings.push('Falta version del catálogo');
  }

  if (!catalog.categories || !Array.isArray(catalog.categories)) {
    errors.push('categories debe ser un array');
    printResults();
    return;
  }

  if (catalog.categories.length === 0) {
    warnings.push('El catálogo no tiene categorías');
  }

  const allDishIds = [];

  catalog.categories.forEach((category, ci) => {
    if (!category.categoryId) errors.push(`Categoría [${ci}]: falta categoryId`);
    if (!category.categoryName) errors.push(`Categoría [${ci}]: falta categoryName`);
    if (!category.categoryIcon) warnings.push(`Categoría "${category.categoryId || ci}": falta categoryIcon`);

    if (!category.subcategories || !Array.isArray(category.subcategories)) {
      errors.push(`Categoría "${category.categoryId}": falta subcategories`);
      return;
    }

    if (category.subcategories.length === 0) {
      warnings.push(`Categoría "${category.categoryId}": sin subcategorías`);
    }

    category.subcategories.forEach((sub, si) => {
      if (!sub.subcategoryId) errors.push(`Categoría "${category.categoryId}" > Sub [${si}]: falta subcategoryId`);
      if (!sub.subcategoryName) errors.push(`Categoría "${category.categoryId}" > Sub "${sub.subcategoryId}": falta subcategoryName`);

      if (!sub.dishes || !Array.isArray(sub.dishes)) {
        errors.push(`Categoría "${category.categoryId}" > Sub "${sub.subcategoryId}": falta dishes`);
        return;
      }

      if (sub.dishes.length === 0) {
        warnings.push(`Categoría "${category.categoryId}" > Sub "${sub.subcategoryId}": sin platos`);
      }

      sub.dishes.forEach((dish, di) => {
        const dishLabel = `"${dish.dishId || 'sin-id'}"`;

        if (!dish.dishId) {
          errors.push(`Categoría "${category.categoryId}" > Sub "${sub.subcategoryId}" > Plato [${di}]: falta dishId`);
        } else {
          if (allDishIds.includes(dish.dishId)) {
            errors.push(`dishId duplicado: ${dish.dishId}`);
          }
          allDishIds.push(dish.dishId);
        }

        if (!dish.dishName) errors.push(`Plato ${dishLabel}: falta dishName`);

        if (!dish.imagePath) {
          errors.push(`Plato ${dishLabel}: falta imagePath`);
        } else {
          const imageFullPath = resolve(__dirname, '..', 'src', 'assets', 'images', dish.imagePath);
          if (!existsSync(imageFullPath)) {
            warnings.push(`Plato ${dishLabel}: imagen no encontrada en ${dish.imagePath}`);
          }
        }

        if (!dish.prepTimeMinutes || typeof dish.prepTimeMinutes !== 'number' || dish.prepTimeMinutes <= 0) {
          errors.push(`Plato ${dishLabel}: prepTimeMinutes debe ser número positivo`);
        }

        if (!dish.servings || typeof dish.servings !== 'number' || dish.servings <= 0) {
          errors.push(`Plato ${dishLabel}: servings debe ser número positivo`);
        }

        if (dish.difficulty && !VALID_DIFFICULTIES.includes(dish.difficulty)) {
          errors.push(`Plato ${dishLabel}: difficulty inválido "${dish.difficulty}". Válidos: ${VALID_DIFFICULTIES.join(', ')}`);
        }

        if (!dish.ingredients || !Array.isArray(dish.ingredients) || dish.ingredients.length === 0) {
          errors.push(`Plato ${dishLabel}: debe tener al menos 1 ingrediente`);
        } else {
          dish.ingredients.forEach((ing, ii) => {
            if (!ing.name) errors.push(`Plato ${dishLabel} > Ingrediente [${ii}]: falta name`);
            if (typeof ing.quantity !== 'number' || ing.quantity <= 0) {
              errors.push(`Plato ${dishLabel} > Ingrediente "${ing.name || ii}": quantity inválido`);
            }
            if (ing.unit && !VALID_UNITS.includes(ing.unit)) {
              errors.push(`Plato ${dishLabel} > Ingrediente "${ing.name}": unidad "${ing.unit}" no válida`);
            }
          });
        }

        if (!dish.steps || !Array.isArray(dish.steps) || dish.steps.length === 0) {
          errors.push(`Plato ${dishLabel}: debe tener al menos 1 paso`);
        } else {
          dish.steps.forEach((step, si) => {
            if (!step.instruction || step.instruction.trim() === '') {
              errors.push(`Plato ${dishLabel} > Paso [${si}]: instruction vacía`);
            }
          });
        }
      });
    });
  });

  printResults();
}

function printResults() {
  console.log('\n=== VALIDACIÓN DEL CATÁLOGO ===\n');

  if (errors.length === 0 && warnings.length === 0) {
    console.log('✅ Catálogo válido. Sin errores ni advertencias.\n');
    process.exit(0);
  }

  if (errors.length > 0) {
    console.log(`❌ ${errors.length} ERROR${errors.length > 1 ? 'ES' : ''}:`);
    errors.forEach(e => console.log(`   • ${e}`));
    console.log();
  }

  if (warnings.length > 0) {
    console.log(`⚠️  ${warnings.length} ADVERTENCIA${warnings.length > 1 ? 'S' : ''}:`);
    warnings.forEach(w => console.log(`   • ${w}`));
    console.log();
  }

  if (errors.length > 0) {
    process.exit(1);
  }

  process.exit(0);
}

validate();
