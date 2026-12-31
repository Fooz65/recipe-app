const API_URL = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';

// Get recipes from TheMealDB
export async function fetchRecipes(searchText) {
  const response = await fetch(API_URL + encodeURIComponent(searchText));
  if (!response.ok) {
    throw new Error('Request failed');
  }
  const data = await response.json();
  return (data.meals || []).map(toRecipe);
}

// Change the API data into the same shape as our own recipes
function toRecipe(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal['strIngredient' + i];
    if (name && name.trim() !== '') {
      ingredients.push(name);
    }
  }
  return {
    id: 'api-' + meal.idMeal,
    name: meal.strMeal,
    image: meal.strMealThumb,
    time: meal.strCategory,
    description: meal.strInstructions,
    ingredients: ingredients,
  };
}
