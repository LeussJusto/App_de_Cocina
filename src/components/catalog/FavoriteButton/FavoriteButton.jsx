// src/components/catalog/FavoriteButton/FavoriteButton.jsx
import clsx from 'clsx';
import styles from './FavoriteButton.module.css';

function FavoriteButton({ isFav, onToggle, className, ...props }) {
  const handleToggle = (e) => {
    e.stopPropagation(); // Avoid triggering parent item click events
    onToggle();
  };

  return (
    <button
      onClick={handleToggle}
      className={clsx(styles.favBtn, isFav && styles.active, className)}
      aria-label={isFav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      {...props}
    >
      <span className={styles.icon} role="img" aria-label="corazon">
        {isFav ? '❤️' : '🤍'}
      </span>
    </button>
  );
}

export default FavoriteButton;
