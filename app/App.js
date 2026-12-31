import { useState } from 'react';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';

export default function App() {
  const [screen, setScreen] = useState('login');
  const [recipe, setRecipe] = useState(null);

  function openRecipe(item) {
    setRecipe(item);
    setScreen('detail');
  }

  if (screen === 'signup') {
    return <SignupScreen onGoToLogin={() => setScreen('login')} />;
  }

  if (screen === 'home') {
    return <HomeScreen onOpenRecipe={openRecipe} />;
  }

  if (screen === 'detail') {
    return <DetailScreen recipe={recipe} onBack={() => setScreen('home')} />;
  }

  return (
    <LoginScreen
      onGoToSignup={() => setScreen('signup')}
      onLogin={() => setScreen('home')}
    />
  );
}
