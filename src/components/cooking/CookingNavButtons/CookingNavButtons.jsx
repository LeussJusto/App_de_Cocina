// src/components/cooking/CookingNavButtons/CookingNavButtons.jsx
import clsx from 'clsx';
import { useCookingSession } from '../../../hooks/useCookingSession';
import styles from './CookingNavButtons.module.css';

function CookingNavButtons({ onFinish }) {
  const { currentStepIndex, totalSteps, goToNext, goToPrev } = useCookingSession();

  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === totalSteps - 1;

  return (
    <div className={styles.container}>
      <button
        onClick={goToPrev}
        disabled={isFirstStep}
        className={styles.button}
      >
        <span>◀ Anterior</span>
      </button>

      {isLastStep ? (
        <button
          onClick={onFinish}
          className={clsx(styles.button, styles.finish)}
        >
          <span>Terminar Receta ✔</span>
        </button>
      ) : (
        <button
          onClick={goToNext}
          className={clsx(styles.button, styles.primary)}
        >
          <span>Siguiente ▶</span>
        </button>
      )}
    </div>
  );
}

export default CookingNavButtons;
