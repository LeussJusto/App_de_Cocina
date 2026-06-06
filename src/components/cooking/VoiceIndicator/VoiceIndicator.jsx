// src/components/cooking/VoiceIndicator/VoiceIndicator.jsx
import clsx from 'clsx';
import { useVoiceControl } from '../../../hooks/useVoiceControl';
import styles from './VoiceIndicator.module.css';

function VoiceIndicator() {
  const { isListening, isSupported, toggleListening } = useVoiceControl();

  if (!isSupported) {
    return (
      <div className={clsx(styles.container, styles.unsupported)}>
        <div className={styles.micCircle} title="Control de voz no disponible en este dispositivo">
          🚫
        </div>
        <span className={styles.label}>Voz no disponible</span>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <button
        onClick={toggleListening}
        className={clsx(styles.micCircle, isListening && styles.listening)}
        aria-label={isListening ? 'Desactivar micrófono' : 'Activar micrófono'}
      >
        {isListening ? '🎤' : '🎙️'}
      </button>
      
      <span className={clsx(styles.label, isListening && styles.listeningText)}>
        {isListening ? 'Escuchando comandos...' : 'Toca el micrófono para hablar'}
      </span>
    </div>
  );
}

export default VoiceIndicator;
