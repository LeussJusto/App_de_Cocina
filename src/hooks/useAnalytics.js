// src/hooks/useAnalytics.js
import { useCallback } from 'react';
import AnalyticsService from '../services/AnalyticsService';

export function useAnalytics() {
  const trackEvent = useCallback((eventName, params) => {
    AnalyticsService.trackEvent(eventName, params);
  }, []);

  return {
    trackEvent
  };
}
