// src/context/CookingContext.jsx
import { createContext, useState, useEffect, useContext } from 'react';
import DataService from '../services/DataService';
import StorageService from '../services/StorageService';
import VoiceService from '../services/VoiceService';
import AnalyticsService from '../services/AnalyticsService';
import { AppContext } from './AppContext';
import { ANALYTICS_EVENTS } from '../constants/analyticsEvents';
import { VOICE_COMMANDS } from '../constants/voiceCommands';

export const CookingContext = createContext();

export function CookingProvider({ dishId, children }) {
  const { registerRecipeCompleted } = useContext(AppContext);
  const dish = DataService.getDishById(dishId);
  
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const steps = dish ? dish.steps : [];
  const totalSteps = steps.length;

  // 1. Initialize cooking progress: resume or start fresh
  useEffect(() => {
    if (!dish) return;

    const savedProgress = StorageService.getCookingProgress();
    if (savedProgress && savedProgress.dishId === dishId) {
      setCurrentStepIndex(savedProgress.stepIndex);
      console.log(`[Cooking] Resumed recipe "${dishId}" at step ${savedProgress.stepIndex + 1}`);
    } else {
      setCurrentStepIndex(0);
      StorageService.saveCookingProgress(dishId, 0);
      console.log(`[Cooking] Started new cooking session for recipe "${dishId}"`);
    }

    // Attempt to lock portrait orientation (Mobile optimization)
    try {
      if (window.screen && window.screen.orientation && window.screen.orientation.lock) {
        window.screen.orientation.lock('portrait').catch(err => {
          console.log('Orientation lock not supported or failed:', err.message);
        });
      }
    } catch (e) {
      console.log('Orientation lock checking failed');
    }

    return () => {
      // Cleanup: stop voice and TTS when exiting Cooking Screen
      VoiceService.stopListening();
      VoiceService.cancelSpeaking();
      try {
        if (window.screen && window.screen.orientation && window.screen.orientation.unlock) {
          window.screen.orientation.unlock();
        }
      } catch (e) {}
    };
  }, [dishId]);

  // 2. Persist step index on change
  useEffect(() => {
    if (!dish) return;
    StorageService.saveCookingProgress(dishId, currentStepIndex);
  }, [currentStepIndex, dishId]);

  // 3. TTS Reader
  const repeatStep = () => {
    if (!steps[currentStepIndex]) return;
    const instructionText = steps[currentStepIndex].instruction;
    const tipText = steps[currentStepIndex].tip ? `. Consejo: ${steps[currentStepIndex].tip}` : '';
    
    setIsSpeaking(true);
    AnalyticsService.trackEvent(ANALYTICS_EVENTS.TTS_ACTIVATED, { dishId, stepIndex: currentStepIndex });
    
    VoiceService.speak(instructionText + tipText, () => {
      setIsSpeaking(false);
    });
  };

  // 4. Navigation Actions
  const goToNext = () => {
    if (currentStepIndex < totalSteps - 1) {
      // Cancel speech of previous step
      VoiceService.cancelSpeaking();
      setIsSpeaking(false);

      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const goToPrev = () => {
    if (currentStepIndex > 0) {
      // Cancel speech of previous step
      VoiceService.cancelSpeaking();
      setIsSpeaking(false);

      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const finishCooking = () => {
    VoiceService.stopListening();
    VoiceService.cancelSpeaking();
    registerRecipeCompleted(dishId);
    StorageService.clearCookingProgress();
  };

  // 5. Voice control engine integration
  useEffect(() => {
    if (!VoiceService.isSupported()) return;

    const handleVoiceCommand = (transcript) => {
      const text = transcript.toLowerCase().trim();
      
      const isNext = VOICE_COMMANDS.NEXT.some(cmd => text.includes(cmd));
      const isPrev = VOICE_COMMANDS.PREV.some(cmd => text.includes(cmd));
      const isRepeat = VOICE_COMMANDS.REPEAT.some(cmd => text.includes(cmd));

      if (isNext) {
        console.log('[Voice Command] Matched: NEXT');
        AnalyticsService.trackEvent(ANALYTICS_EVENTS.VOICE_COMMAND_USED, { command: 'next', dishId });
        goToNext();
      } else if (isPrev) {
        console.log('[Voice Command] Matched: PREV');
        AnalyticsService.trackEvent(ANALYTICS_EVENTS.VOICE_COMMAND_USED, { command: 'prev', dishId });
        goToPrev();
      } else if (isRepeat) {
        console.log('[Voice Command] Matched: REPEAT');
        AnalyticsService.trackEvent(ANALYTICS_EVENTS.VOICE_COMMAND_USED, { command: 'repeat', dishId });
        repeatStep();
      }
    };

    // Auto-timeout of microphone after 30s of inactivity to save battery (Recomendación 15.2)
    let silenceTimer;
    const resetSilenceTimer = () => {
      clearTimeout(silenceTimer);
      silenceTimer = setTimeout(() => {
        console.log('[Voice] Inactivity timeout reached. Turning off microphone.');
        VoiceService.stopListening();
        setIsListening(false);
      }, 30000);
    };

    // Toggle voice listening
    if (isListening) {
      VoiceService.startListening((transcript) => {
        resetSilenceTimer();
        handleVoiceCommand(transcript);
      });
      resetSilenceTimer();
    } else {
      VoiceService.stopListening();
      clearTimeout(silenceTimer);
    }

    return () => {
      clearTimeout(silenceTimer);
    };
  }, [isListening, currentStepIndex]);

  const toggleListening = () => {
    setIsListening(prev => !prev);
  };

  return (
    <CookingContext.Provider
      value={{
        dish,
        currentStepIndex,
        totalSteps,
        isListening,
        isSpeaking,
        goToNext,
        goToPrev,
        repeatStep,
        finishCooking,
        toggleListening,
        currentStep: steps[currentStepIndex] || null
      }}
    >
      {children}
    </CookingContext.Provider>
  );
}
