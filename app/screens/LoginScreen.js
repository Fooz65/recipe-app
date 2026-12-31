import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function LoginScreen({ onGoToSignup, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleLogin() {
    if (email === '' || password === '') {
      setError('Please enter Email and Password');
      return;
    }
    setError('');
    onLogin();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Log In</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        secureTextEntry
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
      />
      {error !== '' && <Text style={styles.error}>{error}</Text>}
      <Button title="Log In" onPress={handleLogin} />
      <View style={{ height: 12 }} />
      <Button title="Sign Up" onPress={onGoToSignup} />
      <Text style={{ marginTop: 16 }} onPress={onGoToSignup}>Don't have an account? Sign up</Text>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 28, marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#999', padding: 12, marginBottom: 12 },
  error: { color: 'red', marginBottom: 12 },
});