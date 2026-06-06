// src/components/recipe/RecipeHeader/RecipeHeader.jsx
import ImageOptimized from '../../common/ImageOptimized/ImageOptimized';
import Badge from '../../common/Badge/Badge';
import { formatTime } from '../../../utils/formatTime';
import styles from './RecipeHeader.module.css';

function RecipeHeader({ dish }) {
  const { dishName, imagePath, prepTimeMinutes, servings, difficulty, tags = [] } = dish;

  return (
    <div className={styles.header}>
      <div className={styles.imageContainer}>
        <ImageOptimized imagePath={imagePath} alt={dishName} />
        <div className={styles.overlay} />
      </div>
      
      <div className={styles.info}>
        <h1 className={styles.title}>{dishName}</h1>
        
        <div className={styles.metaRow}>
          <span className={styles.metaItem}>
            <span role="img" aria-label="tiempo">⏱️</span> {formatTime(prepTimeMinutes)}
          </span>
          <span className={styles.metaItem}>
            <span role="img" aria-label="porciones">👥</span> {servings} {servings === 1 ? 'porción' : 'porciones'}
          </span>
          <Badge variant={difficulty}>{difficulty}</Badge>
        </div>
        
        {tags.length > 0 && (
          <div className={styles.tags}>
            {tags.map(tag => (
              <Badge key={tag} variant="default">
                #{tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default RecipeHeader;
