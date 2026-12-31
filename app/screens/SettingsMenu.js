import { View, Text, TouchableOpacity, Button, StyleSheet } from 'react-native';

const menuItems = [
  { screen: 'settings', icon: '⚙️', label: 'Settings' },
  { screen: 'notifications', icon: '🔔', label: 'Notifications' },
  { screen: 'favorites', icon: '❤️', label: 'Favorites' },
  { screen: 'online', icon: '🌍', label: 'Online recipes' },
  { screen: 'login', icon: '🚪', label: 'Log out' },
];

export default function SettingsMenu({ onSelect, onBack }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu</Text>
      {menuItems.map((item) => (
        <TouchableOpacity
          key={item.screen}
          style={styles.item}
          onPress={() => onSelect(item.screen)}
        >
          <Text style={styles.icon}>{item.icon}</Text>
          <Text style={styles.label}>{item.label}</Text>
          <Text style={styles.arrow}>➜</Text>
        </TouchableOpacity>
      ))}
      <View style={{ height: 16 }} />
      <Button title="Back to Home" onPress={onBack} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16, paddingTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 16 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#ddd',
    paddingVertical: 16,
  },
  icon: { fontSize: 24, marginRight: 16 },
  label: { fontSize: 18, flex: 1 },
  arrow: { fontSize: 20, color: '#2196F3' },
});
