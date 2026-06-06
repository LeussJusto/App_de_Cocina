// src/hooks/useTTS.js
import { useContext } from 'react';
import { CookingContext } from '../context/CookingContext';

export function useTTS() {
  const context = useContext(CookingContext);

  if (!context) {
    return {
      isSpeaking: false,
      repeatStep: () => {}
    };
  }

  return {
    isSpeaking: context.isSpeaking,
    repeatStep: context.repeatStep
  };
}
