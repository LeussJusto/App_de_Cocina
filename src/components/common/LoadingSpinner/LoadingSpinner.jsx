// src/components/common/LoadingSpinner/LoadingSpinner.jsx
import styles from './LoadingSpinner.module.css';

function LoadingSpinner({ message = 'Cargando sabores...' }) {
  return (
    <div className={styles.container}>
      <div className={styles.spinner} role="status" aria-label="cargando"></div>
      <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{message}</p>
    </div>
  );
}

export default LoadingSpinner;
