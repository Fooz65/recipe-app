import { useEffect, useState } from 'react';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import OnlineScreen from './screens/OnlineScreen';
import { loadFavorites, saveFavorites } from './screens/storage';

export default function App() {
  const [screen, setScreen] = useState('login');
  const [recipe, setRecipe] = useState(null);
  const [previousScreen, setPreviousScreen] = useState('home');
  const [favorites, setFavorites] = useState([]);

  // Load the saved favorites when the app starts
  useEffect(() => {
    loadFavorites().then(setFavorites);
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

  if (screen === 'signup') {
    return <SignupScreen onGoToLogin={() => setScreen('login')} />;
  }

  if (screen === 'home') {
    return (
      <HomeScreen
        onOpenRecipe={openRecipe}
        onOpenFavorites={() => setScreen('favorites')}
        onOpenOnline={() => setScreen('online')}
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
