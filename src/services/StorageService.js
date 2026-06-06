// src/services/StorageService.js
import { STORAGE_KEYS } from '../constants/storageKeys';
import { storage } from '../utils/storage';
import { generateDeviceToken } from '../utils/generateDeviceToken';

class StorageService {
  // --- FAVORITES ---
  getFavorites() {
    return storage.get(STORAGE_KEYS.FAVORITES, []);
  }

  addFavorite(dishId) {
    const favorites = this.getFavorites();
    if (!favorites.includes(dishId)) {
      favorites.push(dishId);
      storage.set(STORAGE_KEYS.FAVORITES, favorites);
    }
    return favorites;
  }

  removeFavorite(dishId) {
    let favorites = this.getFavorites();
    favorites = favorites.filter(id => id !== dishId);
    storage.set(STORAGE_KEYS.FAVORITES, favorites);
    return favorites;
  }

  isFavorite(dishId) {
    const favorites = this.getFavorites();
    return favorites.includes(dishId);
  }

  // --- COOKING HISTORY ---
  getCookingHistory() {
    return storage.get(STORAGE_KEYS.COOKING_HISTORY, {});
  }

  incrementCookCount(dishId) {
    const history = this.getCookingHistory();
    history[dishId] = (history[dishId] || 0) + 1;
    storage.set(STORAGE_KEYS.COOKING_HISTORY, history);
    return history;
  }

  // --- COOKING SESSION PROGRESS ---
  saveCookingProgress(dishId, stepIndex) {
    const progress = {
      dishId,
      stepIndex,
      savedAt: Date.now()
    };
    storage.set(STORAGE_KEYS.COOKING_PROGRESS, progress);
    return progress;
  }

  getCookingProgress() {
    return storage.get(STORAGE_KEYS.COOKING_PROGRESS, null);
  }

  clearCookingProgress() {
    storage.remove(STORAGE_KEYS.COOKING_PROGRESS);
  }

  // --- DEVICE TOKEN ---
  getDeviceToken() {
    let token = storage.get(STORAGE_KEYS.DEVICE_TOKEN, null);
    if (!token) {
      token = generateDeviceToken();
      storage.set(STORAGE_KEYS.DEVICE_TOKEN, token);
    }
    return token;
  }
}

export default new StorageService();
