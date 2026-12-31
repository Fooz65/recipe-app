import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'favorites';

// Read the saved favorites from local storage
export async function loadFavorites() {
  try {
    const text = await AsyncStorage.getItem(KEY);
    return text ? JSON.parse(text) : [];
  } catch (error) {
    console.log('Could not load favorites', error);
    return [];
  }
}

// Save the favorites to local storage
export async function saveFavorites(favorites) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(favorites));
  } catch (error) {
    console.log('Could not save favorites', error);
  }
}

// Read the raw saved text, to show what is inside local storage
export async function readSavedText() {
  const text = await AsyncStorage.getItem(KEY);
  return text || 'Nothing saved';
}

const SETTINGS_KEY = 'settings';

export const defaultSettings = {
  name: '',
  showTime: true,
  notifications: false,
};

// Read the saved settings
export async function loadSettings() {
  try {
    const text = await AsyncStorage.getItem(SETTINGS_KEY);
    return text ? { ...defaultSettings, ...JSON.parse(text) } : defaultSettings;
  } catch (error) {
    console.log('Could not load settings', error);
    return defaultSettings;
  }
}

// Save the settings
export async function saveSettings(settings) {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.log('Could not save settings', error);
  }
}
