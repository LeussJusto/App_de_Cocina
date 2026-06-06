// src/services/AnalyticsService.js
import { initializeApp } from 'firebase/app';
import { getAnalytics, logEvent } from 'firebase/analytics';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { storage } from '../utils/storage';
import StorageService from './StorageService';

// Fallback Firebase configurations from env (configured in vite.config.js & .env)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

class AnalyticsService {
  constructor() {
    this.analytics = null;
    this.isFirebaseInitialized = false;
    this.initFirebase();
    this.initNetworkListener();
  }

  initFirebase() {
    // Only attempt to initialize if keys are valid (not default mock strings or empty)
    const isValidConfig = firebaseConfig.apiKey && 
                          firebaseConfig.apiKey !== 'mock_key' && 
                          firebaseConfig.apiKey !== 'your_api_key_here';
    
    if (isValidConfig) {
      try {
        const app = initializeApp(firebaseConfig);
        this.analytics = getAnalytics(app);
        this.isFirebaseInitialized = true;
        console.log('Firebase Analytics initialized successfully');
      } catch (error) {
        console.warn('Firebase Analytics initialization failed:', error.message);
      }
    } else {
      console.log('Firebase Analytics running in simulation mode (no credentials provided)');
    }
  }

  getQueue() {
    return storage.get(STORAGE_KEYS.ANALYTICS_QUEUE, []);
  }

  saveQueue(queue) {
    storage.set(STORAGE_KEYS.ANALYTICS_QUEUE, queue);
  }

  trackEvent(eventName, params = {}) {
    const deviceId = StorageService.getDeviceToken();
    const eventData = {
      event: eventName,
      params: {
        ...params,
        device_id: deviceId
      },
      timestamp: Date.now()
    };

    console.log(`[Analytics] Track event: ${eventName}`, eventData.params);

    if (navigator.onLine) {
      this.sendToFirebase(eventData);
    } else {
      // Offline: Add to queue
      const queue = this.getQueue();
      queue.push(eventData);
      this.saveQueue(queue);
      console.log(`[Analytics] Offline: Queued event. Current queue length: ${queue.length}`);
    }
  }

  sendToFirebase(eventData) {
    if (this.isFirebaseInitialized && this.analytics) {
      try {
        logEvent(this.analytics, eventData.event, eventData.params);
      } catch (error) {
        console.error('Error logging event to Firebase:', error);
        // Put back in queue if it failed to send
        const queue = this.getQueue();
        queue.push(eventData);
        this.saveQueue(queue);
      }
    }
  }

  flushQueue() {
    if (!navigator.onLine) return;

    const queue = this.getQueue();
    if (queue.length === 0) return;

    console.log(`[Analytics] Online: Syncing ${queue.length} queued events to Firebase...`);

    // Process all events
    while (queue.length > 0) {
      const eventData = queue.shift();
      this.sendToFirebase(eventData);
    }

    this.saveQueue([]);
    console.log('[Analytics] Queue cleared and synced');
  }

  initNetworkListener() {
    if (typeof window === 'undefined') return;

    window.addEventListener('online', () => {
      console.log('[Analytics] Device came online. Flushing event queue...');
      this.flushQueue();
    });
    
    // Also try to flush right now if online
    if (navigator.onLine) {
      setTimeout(() => this.flushQueue(), 2000);
    }
  }
}

export default new AnalyticsService();
