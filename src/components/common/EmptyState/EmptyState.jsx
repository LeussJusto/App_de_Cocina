// src/components/common/EmptyState/EmptyState.jsx
import styles from './EmptyState.module.css';

function EmptyState({ title = 'No se encontraron resultados', message, icon = '🍽️', children }) {
  return (
    <div className={styles.container}>
      <span className={styles.icon} role="img" aria-label="icono">{icon}</span>
      <h3 className={styles.title}>{title}</h3>
      {message && <p className={styles.message}>{message}</p>}
      {children}
    </div>
  );
}

export default EmptyState;
