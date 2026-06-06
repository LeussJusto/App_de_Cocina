// src/components/cooking/CookingProgress/CookingProgress.jsx
import styles from './CookingProgress.module.css';

function CookingProgress({ currentStepIndex, totalSteps }) {
  const percentage = totalSteps > 0 ? Math.round(((currentStepIndex + 1) / totalSteps) * 100) : 0;
  
  return (
    <div className={styles.container}>
      <div className={styles.textRow}>
        <span className={styles.label}>Paso {currentStepIndex + 1} de {totalSteps}</span>
        <span>{percentage}%</span>
      </div>
      <div className={styles.barBg}>
        <div className={styles.barFill} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

export default CookingProgress;
