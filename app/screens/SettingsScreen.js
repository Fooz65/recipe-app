import { View, Text, TextInput, Switch, Button, StyleSheet } from 'react-native';

export default function SettingsScreen({ settings, onChange, onClearFavorites, onBack }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <Text style={styles.label}>Your name</Text>
      <TextInput
        style={styles.input}
        placeholder="Write your name"
        value={settings.name}
        onChangeText={(text) => onChange({ ...settings, name: text })}
      />

      <View style={styles.row}>
        <Text style={styles.label}>Show cooking time</Text>
        <Switch
          value={settings.showTime}
          onValueChange={(value) => onChange({ ...settings, showTime: value })}
        />
      </View>

      <Button title="Clear favorites" color="#E91E63" onPress={onClearFavorites} />
      <Text style={styles.note}>Changes are saved automatically.</Text>

      <Button title="Back to Menu" onPress={onBack} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16, paddingTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  label: { fontSize: 18 },
  input: { borderWidth: 1, borderColor: '#999', padding: 12, marginTop: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 24,
  },
  note: { color: '#666', marginVertical: 16 },
});
