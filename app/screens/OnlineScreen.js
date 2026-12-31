import { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, Button, ActivityIndicator, StyleSheet } from 'react-native';
import { fetchRecipes } from './api';
import RecipeCard from './RecipeCard';

export default function OnlineScreen({ onOpenRecipe, onBack }) {
  const [search, setSearch] = useState('chicken');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function loadMeals() {
    setLoading(true);
    setError('');
    try {
      setMeals(await fetchRecipes(search));
    } catch (e) {
      setError('Could not load recipes. Check your internet.');
    }
    setLoading(false);
  }

  useEffect(() => {
    loadMeals();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Online Recipes</Text>
      <Text style={styles.source}>Data from TheMealDB API</Text>
      <TextInput
        style={styles.input}
        placeholder="Search recipes"
        value={search}
        onChangeText={setSearch}
      />
      <View style={styles.button}>
        <Button title="Search" onPress={loadMeals} />
      </View>

      {loading && <ActivityIndicator size="large" />}
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={meals}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          !loading && error === '' ? <Text style={styles.source}>No recipes found</Text> : null
        }
        renderItem={({ item }) => (
          <RecipeCard recipe={item} onPress={() => onOpenRecipe(item)} />
        )}
      />
      <View style={styles.button}>
        <Button title="Back to Home" onPress={onBack} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', marginHorizontal: 16 },
  source: { color: '#666', marginHorizontal: 16, marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#999', padding: 12, marginHorizontal: 16 },
  button: { padding: 16 },
  error: { color: 'red', marginHorizontal: 16, marginBottom: 12 },
});
