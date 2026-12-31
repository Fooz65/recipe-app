import { useEffect, useState } from 'react';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import OnlineScreen from './screens/OnlineScreen';
import SettingsMenu from './screens/SettingsMenu';
import SettingsScreen from './screens/SettingsScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import {
  loadFavorites,
  saveFavorites,
  loadSettings,
  saveSettings,
  defaultSettings,
} from './screens/storage';

export default function App() {
  const [screen, setScreen] = useState('login');
  const [recipe, setRecipe] = useState(null);
  const [previousScreen, setPreviousScreen] = useState('home');
  const [favorites, setFavorites] = useState([]);
  const [settings, setSettings] = useState(defaultSettings);

  // Load the saved data when the app starts
  useEffect(() => {
    loadFavorites().then(setFavorites);
    loadSettings().then(setSettings);
  }, []);

  function openRecipe(item) {
    setPreviousScreen(screen);
    setRecipe(item);
    setScreen('detail');
  }

  function isFavorite(item) {
    return favorites.some((favorite) => favorite.id === item.id);
  }

  function toggleFavorite(item) {
    const newFavorites = isFavorite(item)
      ? favorites.filter((favorite) => favorite.id !== item.id)
      : [...favorites, item];
    setFavorites(newFavorites);
    saveFavorites(newFavorites);
  }

  function changeSettings(newSettings) {
    setSettings(newSettings);
    saveSettings(newSettings);
  }

  function clearFavorites() {
    setFavorites([]);
    saveFavorites([]);
  }

  if (screen === 'signup') {
    return <SignupScreen onGoToLogin={() => setScreen('login')} />;
  }

  if (screen === 'home') {
    return (
      <HomeScreen
        settings={settings}
        onOpenRecipe={openRecipe}
        onOpenFavorites={() => setScreen('favorites')}
        onOpenOnline={() => setScreen('online')}
        onOpenMenu={() => setScreen('menu')}
      />
    );
  }

  if (screen === 'menu') {
    return <SettingsMenu onSelect={setScreen} onBack={() => setScreen('home')} />;
  }

  if (screen === 'settings') {
    return (
      <SettingsScreen
        settings={settings}
        onChange={changeSettings}
        onClearFavorites={clearFavorites}
        onBack={() => setScreen('menu')}
      />
    );
  }

  if (screen === 'notifications') {
    return (
      <NotificationsScreen
        settings={settings}
        onChange={changeSettings}
        onBack={() => setScreen('menu')}
      />
    );
  }

  if (screen === 'detail') {
    return (
      <DetailScreen
        recipe={recipe}
        isFavorite={isFavorite(recipe)}
        onToggleFavorite={() => toggleFavorite(recipe)}
        onBack={() => setScreen(previousScreen)}
      />
    );
  }

  if (screen === 'favorites') {
    return (
      <FavoritesScreen
        favorites={favorites}
        onOpenRecipe={openRecipe}
        onBack={() => setScreen('home')}
      />
    );
  }

  if (screen === 'online') {
    return <OnlineScreen onOpenRecipe={openRecipe} onBack={() => setScreen('home')} />;
  }

  return (
    <LoginScreen
      onGoToSignup={() => setScreen('signup')}
      onLogin={() => setScreen('home')}
    />
  );
}
