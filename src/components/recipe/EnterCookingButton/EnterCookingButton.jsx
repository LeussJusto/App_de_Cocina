// src/components/recipe/EnterCookingButton/EnterCookingButton.jsx
import styles from './EnterCookingButton.module.css';

function EnterCookingButton({ onClick }) {
  return (
    <div className={styles.container}>
      <button className={styles.button} onClick={onClick}>
        <span className={styles.icon} role="img" aria-label="cocinero">🧑‍🍳</span>
        <span>Entrar a Modo Cocina</span>
      </button>
    </div>
  );
}

export default EnterCookingButton;
