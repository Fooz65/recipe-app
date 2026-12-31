import { View, Text, Image, Button, ScrollView, StyleSheet } from 'react-native';

export default function DetailScreen({ recipe, isFavorite, onToggleFavorite, onBack }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {recipe.image ? (
        <Image source={{ uri: recipe.image }} style={styles.image} />
      ) : (
        <Text style={styles.emoji}>{recipe.emoji}</Text>
      )}
      <Text style={styles.name}>{recipe.name}</Text>
      <Text style={styles.time}>{recipe.time}</Text>

      <View style={{ height: 16 }} />
      <Button
        title={isFavorite ? '♥ Remove from favorites' : '♡ Add to favorites'}
        color="#E91E63"
        onPress={onToggleFavorite}
      />

      <Text style={styles.description}>{recipe.description}</Text>

      <Text style={styles.heading}>Ingredients</Text>
      {recipe.ingredients.map((item, index) => (
        <Text key={index} style={styles.ingredient}>• {item}</Text>
      ))}

      <View style={{ height: 24 }} />
      <Button title="Back" onPress={onBack} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 20, paddingTop: 50 },
  image: { width: 180, height: 180, borderRadius: 12, alignSelf: 'center' },
  emoji: { fontSize: 80, textAlign: 'center' },
  name: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginTop: 8 },
  time: { color: '#666', textAlign: 'center', marginTop: 4 },
  description: { fontSize: 16, marginTop: 20 },
  heading: { fontSize: 20, fontWeight: 'bold', marginTop: 20, marginBottom: 8 },
  ingredient: { fontSize: 16, marginBottom: 4 },
});
