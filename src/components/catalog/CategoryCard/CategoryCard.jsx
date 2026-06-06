// src/components/catalog/CategoryCard/CategoryCard.jsx
import styles from './CategoryCard.module.css';

function CategoryCard({ category, onClick }) {
  const { categoryName, categoryIcon, description } = category;
  
  return (
    <div className={styles.card} onClick={onClick} role="button" tabIndex={0}>
      <span className={styles.icon} role="img" aria-label={categoryName}>
        {categoryIcon}
      </span>
      <h3 className={styles.name}>{categoryName}</h3>
    </div>
  );
}

export default CategoryCard;
