import { View, Text, FlatList, Button, TouchableOpacity, StyleSheet } from 'react-native';
import { recipes } from './recipes';
import RecipeCard from './RecipeCard';

export default function HomeScreen({
  settings,
  onOpenRecipe,
  onOpenFavorites,
  onOpenOnline,
  onOpenMenu,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logo}>
          <Text style={styles.logoIcon}>🍲</Text>
        </View>
        <Text style={styles.headerTitle}>My Recipe App</Text>
        <TouchableOpacity onPress={onOpenMenu} accessibilityLabel="Open menu">
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttons}>
        <View style={styles.button}>
          <Button title="Favorites" onPress={onOpenFavorites} />
        </View>
        <View style={styles.button}>
          <Button title="Online recipes" onPress={onOpenOnline} />
        </View>
      </View>

      {settings.name !== '' && (
        <Text style={styles.hello}>Hello, {settings.name}!</Text>
      )}
      <Text style={styles.subtitle}>Popular recipes</Text>

      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            showTime={settings.showTime}
            onPress={() => onOpenRecipe(item)}
          />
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
  menuIcon: { color: '#fff', fontSize: 30, paddingHorizontal: 8 },
  hello: { fontSize: 18, fontWeight: 'bold', marginHorizontal: 16, marginTop: 16 },
  buttons: { flexDirection: 'row', paddingHorizontal: 12, paddingTop: 16 },
  button: { flex: 1, marginHorizontal: 4 },
  subtitle: { fontSize: 18, margin: 16 },
});
