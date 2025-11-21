// src/utils/storageHelper.js
/**
 * LocalStorage helper for caching user preferences
 */

export const StorageHelper = {
    // Save last used encryption key
    setLastUsedKey: (key) => {
      try {
        localStorage.setItem('lastUsedKey', key);
        return true;
      } catch (error) {
        console.warn('Failed to save key to localStorage:', error);
        return false;
      }
    },
  
    // Get last used encryption key
    getLastUsedKey: () => {
      try {
        return localStorage.getItem('lastUsedKey') || '';
      } catch (error) {
        console.warn('Failed to read key from localStorage:', error);
        return '';
      }
    },
  
    // Clear stored data
    clearData: () => {
      try {
        localStorage.removeItem('lastUsedKey');
        return true;
      } catch (error) {
        console.warn('Failed to clear localStorage:', error);
        return false;
      }
    },
  
    // Save user preferences
    setPreferences: (preferences) => {
      try {
        localStorage.setItem('userPreferences', JSON.stringify(preferences));
        return true;
      } catch (error) {
        console.warn('Failed to save preferences:', error);
        return false;
      }
    },
  
    // Get user preferences
    getPreferences: () => {
      try {
        const prefs = localStorage.getItem('userPreferences');
        return prefs ? JSON.parse(prefs) : {};
      } catch (error) {
        console.warn('Failed to read preferences:', error);
        return {};
      }
    }
  };