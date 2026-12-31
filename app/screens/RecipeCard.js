import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function RecipeCard({ recipe, onPress, showTime = true }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {recipe.image ? (
        <Image source={{ uri: recipe.image }} style={styles.image} />
      ) : (
        <Text style={styles.emoji}>{recipe.emoji}</Text>
      )}
      <View style={styles.cardText}>
        <Text style={styles.name}>{recipe.name}</Text>
        {showTime && <Text style={styles.time}>{recipe.time}</Text>}
      </View>
      <Text style={styles.arrow}>➜</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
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
  image: { width: 48, height: 48, borderRadius: 8, marginRight: 14 },
  emoji: { fontSize: 32, marginRight: 14 },
  cardText: { flex: 1 },
  name: { fontSize: 18, fontWeight: 'bold' },
  time: { color: '#666', marginTop: 4 },
  arrow: { fontSize: 22, color: '#2196F3' },
});
