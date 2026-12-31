import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { recipes } from './recipes';

export default function HomeScreen({ onOpenRecipe }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logo}>
          <Text style={styles.logoIcon}>🍲</Text>
        </View>
        <Text style={styles.headerTitle}>My Recipe App</Text>
      </View>

      <Text style={styles.subtitle}>Popular recipes</Text>

      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => onOpenRecipe(item)}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View style={styles.cardText}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
            <Text style={styles.arrow}>➜</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    paddingTop: 40,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  logoIcon: { fontSize: 24 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', flex: 1 },
  subtitle: { fontSize: 18, margin: 16 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  emoji: { fontSize: 32, marginRight: 14 },
  cardText: { flex: 1 },
  name: { fontSize: 18, fontWeight: 'bold' },
  time: { color: '#666', marginTop: 4 },
  arrow: { fontSize: 22, color: '#2196F3' },
});