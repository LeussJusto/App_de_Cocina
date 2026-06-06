// src/hooks/useVoiceControl.js
import { useContext } from 'react';
import { CookingContext } from '../context/CookingContext';
import { AppContext } from '../context/AppContext';

export function useVoiceControl() {
  const cookingCtx = useContext(CookingContext);
  const appCtx = useContext(AppContext);
  
  const isSupported = appCtx ? appCtx.isVoiceSupported : false;

  if (!cookingCtx) {
    // Return empty stubs if used outside CookingProvider (e.g. general screens)
    return {
      isListening: false,
      isSupported,
      toggleListening: () => {}
    };
  }

  return {
    isListening: cookingCtx.isListening,
    isSupported,
    toggleListening: cookingCtx.toggleListening
  };
}
