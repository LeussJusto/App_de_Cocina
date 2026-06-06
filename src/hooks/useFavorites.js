// src/hooks/useFavorites.js
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export function useFavorites() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useFavorites must be used within an AppProvider');
  }

  const { favorites, toggleFavorite, isFavorite } = context;

  return {
    favorites,
    toggleFavorite,
    isFavorite
  };
}
