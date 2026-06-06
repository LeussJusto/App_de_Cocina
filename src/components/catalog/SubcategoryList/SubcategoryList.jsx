// src/components/catalog/SubcategoryList/SubcategoryList.jsx
import styles from './SubcategoryList.module.css';

function SubcategoryList({ subcategories, onSelect }) {
  return (
    <div className={styles.list}>
      {subcategories.map((sub) => (
        <div
          key={sub.subcategoryId}
          className={styles.item}
          onClick={() => onSelect(sub.subcategoryId)}
          role="button"
          tabIndex={0}
        >
          <div className={styles.info}>
            <span className={styles.name}>{sub.subcategoryName}</span>
            <span className={styles.count}>
              {sub.dishesCount} {sub.dishesCount === 1 ? 'plato' : 'platos'}
            </span>
          </div>
          <span className={styles.arrow} role="img" aria-label="ir">►</span>
        </div>
      ))}
    </div>
  );
}

export default SubcategoryList;
