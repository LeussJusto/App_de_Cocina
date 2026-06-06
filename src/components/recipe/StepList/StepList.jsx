// src/components/recipe/StepList/StepList.jsx
import { formatTime } from '../../../utils/formatTime';
import styles from './StepList.module.css';

function StepList({ steps = [] }) {
  return (
    <div className={styles.section}>
      <h2 className={styles.title}>Preparación</h2>
      <div className={styles.list}>
        {steps.map((step) => (
          <div key={step.stepId} className={styles.item}>
            <div className={styles.numberContainer}>{step.stepId}</div>
            
            <div className={styles.content}>
              <p className={styles.instruction}>{step.instruction}</p>
              
              {step.durationMinutes && (
                <div className={styles.metaRow}>
                  <span className={styles.time}>
                    <span role="img" aria-label="tiempo">⏱️</span> {formatTime(step.durationMinutes)}
                  </span>
                </div>
              )}
              
              {step.tip && (
                <div className={styles.tip}>
                  <strong>Consejo:</strong> {step.tip}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StepList;
