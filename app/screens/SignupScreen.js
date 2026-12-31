import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function  SignupScreen({ onGoToLogin }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSignup() {
    if (username === '' || email === '' || password === '') {
      setError('Please fill in all fields');
      return;
    }
    setError('');
    alert('Account created!');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />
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
      <Button title="Sign Up" onPress={handleSignup} />
      <Text style={{ marginTop: 16 }} onPress={onGoToLogin}>Already have an account? Log in</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 28, marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#999', padding: 12, marginBottom: 12 },
  error: { color: 'red', marginBottom: 12 },
});