// src/components/navigation/BackButton/BackButton.jsx
import { useNavigate } from 'react-router-dom';
import styles from './BackButton.module.css';

function BackButton({ label = 'Volver', to, ...props }) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (to) {
      navigate(to);
    } else {
      navigate(-1);
    }
  };

  return (
    <button onClick={handleBack} className={styles.backBtn} {...props}>
      <span className={styles.icon} role="img" aria-label="retroceder">←</span>
      <span>{label}</span>
    </button>
  );
}

export default BackButton;
