// src/context/AppContext.jsx
import { createContext, useState, useEffect } from 'react';
import DataService from '../services/DataService';
import StorageService from '../services/StorageService';
import VoiceService from '../services/VoiceService';
import AnalyticsService from '../services/AnalyticsService';
import { ANALYTICS_EVENTS } from '../constants/analyticsEvents';

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [activeCountry] = useState('peru');
  const [favorites, setFavorites] = useState([]);
  const [cookingHistory, setCookingHistory] = useState({});
  const [isVoiceSupported, setIsVoiceSupported] = useState(false);
  const [catalogInitialized, setCatalogInitialized] = useState(false);

  // Initialize App State
  useEffect(() => {
    // 1. Load favorites and history
    setFavorites(StorageService.getFavorites());
    setCookingHistory(StorageService.getCookingHistory());
    
    // 2. Detect voice support
    const voiceSupport = VoiceService.isSupported();
    setIsVoiceSupported(voiceSupport);

    // 3. Mark catalog as ready
    setCatalogInitialized(true);

    // 4. Track app opened
    AnalyticsService.trackEvent(ANALYTICS_EVENTS.APP_OPENED, { countryId: 'peru' });
  }, []);

  // Actions
  const toggleFavorite = (dishId) => {
    const isFav = favorites.includes(dishId);
    let updatedFavorites;
    if (isFav) {
      updatedFavorites = StorageService.removeFavorite(dishId);
      AnalyticsService.trackEvent(ANALYTICS_EVENTS.FAVORITE_REMOVED, { dishId });
    } else {
      updatedFavorites = StorageService.addFavorite(dishId);
      AnalyticsService.trackEvent(ANALYTICS_EVENTS.FAVORITE_ADDED, { dishId });
    }
    setFavorites([...updatedFavorites]);
  };

  const isFavorite = (dishId) => {
    return favorites.includes(dishId);
  };

  const registerRecipeCompleted = (dishId) => {
    const updatedHistory = StorageService.incrementCookCount(dishId);
    setCookingHistory({ ...updatedHistory });
    AnalyticsService.trackEvent(ANALYTICS_EVENTS.RECIPE_COMPLETED, { dishId });
  };

  return (
    <AppContext.Provider
      value={{
        activeCountry,
        favorites,
        cookingHistory,
        isVoiceSupported,
        catalogInitialized,
        toggleFavorite,
        isFavorite,
        registerRecipeCompleted,
        catalog: DataService.catalog
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
