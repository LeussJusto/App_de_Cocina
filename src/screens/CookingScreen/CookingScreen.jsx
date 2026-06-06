import { useNavigate } from 'react-router-dom';
import { useCookingSession } from '../../hooks/useCookingSession';
import CookingCard from '../../components/cooking/CookingCard/CookingCard';
import CookingProgress from '../../components/cooking/CookingProgress/CookingProgress';
import VoiceIndicator from '../../components/cooking/VoiceIndicator/VoiceIndicator';
import TTSButton from '../../components/cooking/TTSButton/TTSButton';
import CookingNavButtons from '../../components/cooking/CookingNavButtons/CookingNavButtons';
import { ROUTES } from '../../constants/routes';
import styles from './CookingScreen.module.css';

export default function CookingScreen() {
  const navigate = useNavigate();
  const { dish, currentStepIndex, totalSteps, currentStep, finishCooking } =
    useCookingSession();

  const handleFinish = () => {
    finishCooking();
    navigate(ROUTES.HOME);
  };

  if (!dish) {
    return null;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.dishName}>{dish.dishName}</h1>
        <CookingProgress
          currentStepIndex={currentStepIndex}
          totalSteps={totalSteps}
        />
      </div>

      <div className={styles.cardArea}>
        <CookingCard step={currentStep} />
      </div>

      <div className={styles.controls}>
        <VoiceIndicator />
        <TTSButton />
      </div>

      <div className={styles.navArea}>
        <CookingNavButtons onFinish={handleFinish} />
      </div>
    </div>
  );
}
