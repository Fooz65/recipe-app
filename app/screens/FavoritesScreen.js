import { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, ScrollView, StyleSheet } from 'react-native';
import RecipeCard from './RecipeCard';
import { readSavedText } from './storage';

export default function FavoritesScreen({ favorites, onOpenRecipe, onBack }) {
  const [savedText, setSavedText] = useState('');

  // Read the data directly from local storage
  useEffect(() => {
    readSavedText().then(setSavedText);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Favorites</Text>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No favorites yet</Text>}
        renderItem={({ item }) => (
          <RecipeCard recipe={item} onPress={() => onOpenRecipe(item)} />
        )}
      />
      <View style={styles.storageBox}>
        <Text style={styles.storageTitle}>Data in local storage (AsyncStorage)</Text>
        <Text style={styles.storageKey}>Key: favorites</Text>
        <ScrollView style={styles.storageScroll}>
          <Text style={styles.storageText}>{savedText}</Text>
        </ScrollView>
      </View>
      <View style={styles.footer}>
        <Button title="Back to Home" onPress={onBack} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', marginHorizontal: 16, marginBottom: 16 },
  empty: { fontSize: 16, color: '#666', marginHorizontal: 16 },
  storageBox: { backgroundColor: '#f2f2f2', borderRadius: 8, padding: 12, marginHorizontal: 16, marginTop: 12 },
  storageTitle: { fontWeight: 'bold', marginBottom: 4 },
  storageKey: { color: '#666', marginBottom: 4 },
  storageScroll: { maxHeight: 180 },
  storageText: { fontFamily: 'monospace', fontSize: 12 },
  footer: { padding: 16 },
});