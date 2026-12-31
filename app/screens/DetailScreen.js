import { View, Text, Button, ScrollView, StyleSheet } from 'react-native';

export default function DetailScreen({ recipe, onBack }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.emoji}>{recipe.emoji}</Text>
      <Text style={styles.name}>{recipe.name}</Text>
      <Text style={styles.time}>Time: {recipe.time}</Text>
      <Text style={styles.description}>{recipe.description}</Text>

      <Text style={styles.heading}>Ingredients</Text>
      {recipe.ingredients.map((item) => (
        <Text key={item} style={styles.ingredient}>• {item}</Text>
      ))}

      <View style={{ height: 24 }} />
      <Button title="Back to Home" onPress={onBack} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 20, paddingTop: 50 },
  emoji: { fontSize: 80, textAlign: 'center' },
  name: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginTop: 8 },
  time: { color: '#666', textAlign: 'center', marginTop: 4 },
  description: { fontSize: 16, marginTop: 20 },
  heading: { fontSize: 20, fontWeight: 'bold', marginTop: 20, marginBottom: 8 },
  ingredient: { fontSize: 16, marginBottom: 4 },
});