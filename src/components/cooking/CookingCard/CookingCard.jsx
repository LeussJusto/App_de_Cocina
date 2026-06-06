// src/components/cooking/CookingCard/CookingCard.jsx
import { motion, AnimatePresence } from 'framer-motion';
import styles from './CookingCard.module.css';

function CookingCard({ step }) {
  if (!step) return null;

  return (
    <div className={styles.cardContainer}>
      <AnimatePresence mode="wait">
        <motion.div
          key={step.stepId}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className={styles.instructionCard}
        >
          <p className={styles.instruction}>{step.instruction}</p>
          
          {step.tip && (
            <div className={styles.tipBox}>
              <div className={styles.tipTitle}>
                <span role="img" aria-label="tip">💡</span>
                <span>Consejo del Chef</span>
              </div>
              <p>{step.tip}</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default CookingCard;
