// src/components/common/ImageOptimized/ImageOptimized.jsx
import { useState, useEffect } from 'react';
import clsx from 'clsx';
import styles from './ImageOptimized.module.css';

// Gather all static WebP assets at compile time using Vite glob imports
const images = import.meta.glob('/src/assets/images/**/*.{webp,png,jpg,jpeg,ico}', { eager: true });

function ImageOptimized({ imagePath, alt, className, ...props }) {
  const [loaded, setLoaded] = useState(false);
  const [src, setSrc] = useState(null);

  useEffect(() => {
    setLoaded(false);
    if (!imagePath) {
      setSrc(null);
      return;
    }

    const cleanPath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;
    const searchPath = `/src/assets/images/${cleanPath}`;
    const matchedModule = images[searchPath];

    if (matchedModule) {
      setSrc(matchedModule.default || matchedModule);
    } else {
      console.warn(`Static image asset not found for path: ${searchPath}`);
      setSrc(null);
    }
  }, [imagePath]);

  return (
    <div className={clsx(styles.container, className)}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={clsx(styles.img, loaded && styles.loaded)}
          onLoad={() => setLoaded(true)}
          {...props}
        />
      ) : null}
      
      {(!src || !loaded) && (
        <div className={styles.placeholder}>
          <span className={styles.placeholderIcon} role="img" aria-label="platillo">🍲</span>
          <span style={{ fontSize: '0.8rem' }}>Cocina Peruana</span>
        </div>
      )}
    </div>
  );
}

export default ImageOptimized;
