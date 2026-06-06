// src/hooks/useCookingHistory.js
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import DataService from '../services/DataService';

export function useCookingHistory() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useCookingHistory must be used within an AppProvider');
  }

  const { cookingHistory, registerRecipeCompleted } = context;

  // Returns history mapped to full dish objects, sorted by cook count descending
  const getSortedHistory = () => {
    return Object.entries(cookingHistory)
      .map(([dishId, count]) => {
        const dish = DataService.getDishById(dishId);
        return dish ? { ...dish, cookCount: count } : null;
      })
      .filter(item => item !== null)
      .sort((a, b) => b.cookCount - a.cookCount);
  };

  return {
    cookingHistory,
    sortedHistory: getSortedHistory(),
    registerRecipeCompleted
  };
}
