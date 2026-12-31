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