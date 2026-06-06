// src/hooks/useCookingSession.js
import { useContext } from 'react';
import { CookingContext } from '../context/CookingContext';

export function useCookingSession() {
  const context = useContext(CookingContext);

  if (!context) {
    throw new Error('useCookingSession must be used within a CookingProvider');
  }

  return {
    dish: context.dish,
    currentStepIndex: context.currentStepIndex,
    totalSteps: context.totalSteps,
    currentStep: context.currentStep,
    goToNext: context.goToNext,
    goToPrev: context.goToPrev,
    finishCooking: context.finishCooking
  };
}
