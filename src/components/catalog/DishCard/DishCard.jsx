// src/components/catalog/DishCard/DishCard.jsx
import ImageOptimized from '../../common/ImageOptimized/ImageOptimized';
import Badge from '../../common/Badge/Badge';
import FavoriteButton from '../FavoriteButton/FavoriteButton';
import { useFavorites } from '../../../hooks/useFavorites';
import { formatTime } from '../../../utils/formatTime';
import styles from './DishCard.module.css';

function DishCard({ dish, onClick }) {
  const { dishId, dishName, imagePath, prepTimeMinutes, difficulty } = dish;
  const { isFavorite, toggleFavorite } = useFavorites();
  const isFav = isFavorite(dishId);

  return (
    <div className={styles.card} onClick={onClick} role="button" tabIndex={0}>
      <div className={styles.imageWrapper}>
        <ImageOptimized imagePath={imagePath} alt={dishName} />
        <div className={styles.favoriteWrapper}>
          <FavoriteButton isFav={isFav} onToggle={() => toggleFavorite(dishId)} />
        </div>
      </div>
      
      <div className={styles.info}>
        <h4 className={styles.name}>{dishName}</h4>
        
        <div className={styles.meta}>
          <span className={styles.time}>
            <span role="img" aria-label="tiempo">⏱️</span> {formatTime(prepTimeMinutes)}
          </span>
          <Badge variant={difficulty}>{difficulty}</Badge>
        </div>
      </div>
    </div>
  );
}

export default DishCard;
