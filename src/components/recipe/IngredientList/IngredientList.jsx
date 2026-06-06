// src/components/recipe/IngredientList/IngredientList.jsx
import styles from './IngredientList.module.css';

function IngredientList({ ingredients = [] }) {
  return (
    <div className={styles.section}>
      <h2 className={styles.title}>Ingredientes</h2>
      <div className={styles.list}>
        {ingredients.map((ing) => (
          <div key={ing.ingredientId} className={styles.item}>
            <span className={styles.bullet}>•</span>
            <div className={styles.content}>
              <span className={styles.measure}>
                {ing.quantity} {ing.unit}
              </span>
              <span className={styles.name}>de {ing.name}</span>
              {ing.notes && <span className={styles.notes}>({ing.notes})</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default IngredientList;
