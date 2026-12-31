import { useState } from 'react';
import { View, Text, TextInput, Switch, Button, StyleSheet } from 'react-native';
import { askPermission, sendNotification } from './notifications';

export default function NotificationsScreen({ settings, onChange, onBack }) {
  const [message, setMessage] = useState('Time to cook something delicious!');
  const [status, setStatus] = useState('');

  async function toggleNotifications(value) {
    if (value) {
      const allowed = await askPermission();
      if (!allowed) {
        setStatus('Permission denied. Allow notifications first.');
        return;
      }
    }
    setStatus(value ? 'Notifications are on' : 'Notifications are off');
    onChange({ ...settings, notifications: value });
  }

  async function sendTest() {
    try {
      await sendNotification('My Recipe App', message);
      setStatus('Test notification sent!');
    } catch (error) {
      setStatus('Could not send the notification');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifications</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Allow notifications</Text>
        <Switch value={settings.notifications} onValueChange={toggleNotifications} />
      </View>

      <Text style={styles.label}>Reminder message</Text>
      <TextInput style={styles.input} value={message} onChangeText={setMessage} />

      <Button
        title="Send test notification"
        onPress={sendTest}
        disabled={!settings.notifications}
      />
      {status !== '' && <Text style={styles.status}>{status}</Text>}

      <View style={{ height: 24 }} />
      <Button title="Back to Menu" onPress={onBack} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16, paddingTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  label: { fontSize: 18 },
  input: { borderWidth: 1, borderColor: '#999', padding: 12, marginTop: 8, marginBottom: 16 },
  status: { color: 'green', fontSize: 16, marginTop: 16 },
});
