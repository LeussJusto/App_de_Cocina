// src/components/cooking/TTSButton/TTSButton.jsx
import clsx from 'clsx';
import { useTTS } from '../../../hooks/useTTS';
import styles from './TTSButton.module.css';

function TTSButton() {
  const { isSpeaking, repeatStep } = useTTS();

  return (
    <button
      onClick={repeatStep}
      className={clsx(styles.ttsBtn, isSpeaking && styles.speaking)}
      aria-label={isSpeaking ? 'Escuchando lectura' : 'Leer paso en voz alta'}
    >
      {isSpeaking ? '🔊' : '🔈'}
    </button>
  );
}

export default TTSButton;
