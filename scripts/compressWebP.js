import { readdirSync, existsSync } from 'fs';
import { resolve, dirname, extname, basename, join } from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));

const IMAGES_DIR = resolve(__dirname, '..', 'src', 'assets', 'images');

const SUPPORTED_FORMATS = ['.png', '.jpg', '.jpeg', '.bmp', '.tiff', '.tif'];

function ensureWebP() {
  if (!existsSync(IMAGES_DIR)) {
    console.error('ERROR: No se encuentra el directorio de imágenes:', IMAGES_DIR);
    process.exit(1);
  }

  const categories = readdirSync(IMAGES_DIR, { withFileTypes: true }).filter(d => d.isDirectory());

  if (categories.length === 0) {
    console.log('⚠️  No se encontraron categorías de imágenes en src/assets/images/');
    console.log('   Crea carpetas como criolla/, chifa/, selva/, sierra/ con imágenes PNG/JPG.');
    process.exit(0);
  }

  let convertedCount = 0;
  let skippedCount = 0;
  let errorCount = 0;

  categories.forEach(cat => {
    const catPath = join(IMAGES_DIR, cat.name);
    const files = readdirSync(catPath);

    files.forEach(file => {
      const ext = extname(file).toLowerCase();
      if (!SUPPORTED_FORMATS.includes(ext)) return;

      const baseName = basename(file, ext);
      const webpPath = join(catPath, `${baseName}.webp`);

      if (existsSync(webpPath)) {
        skippedCount++;
        return;
      }

      try {
        const inputPath = join(catPath, file);
        console.log(`Convirtiendo: ${cat.name}/${file} → ${baseName}.webp`);

        execSync(
          `npx sharp "${inputPath}" "${webpPath}" --quality 80`,
          { stdio: 'pipe', timeout: 30000 }
        );

        convertedCount++;
        console.log(`  ✓ ${baseName}.webp creado`);
      } catch (err) {
        console.error(`  ✗ Error convirtiendo ${file}: ${err.message}`);
        errorCount++;
      }
    });
  });

  console.log('\n=== RESUMEN ===');
  console.log(`Convertidos: ${convertedCount}`);
  console.log(`Omitidos (ya existen): ${skippedCount}`);
  console.log(`Errores: ${errorCount}`);

  if (errorCount > 0) process.exit(1);
}

if (!existsSync(resolve(__dirname, '..', 'node_modules', 'sharp'))) {
  console.log('📦 Instalando sharp...');
  try {
    execSync('npm install -D sharp', { cwd: resolve(__dirname, '..'), stdio: 'inherit' });
    console.log('✓ sharp instalado\n');
  } catch {
    console.error('ERROR: No se pudo instalar sharp. Ejecuta: npm install -D sharp');
    process.exit(1);
  }
}

ensureWebP();
