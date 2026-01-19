import { FoodItem } from "../types";
import { parseFoodLogOffline } from "./offlineService";

const API_URL = 'https://api.calorieninjas.com/v1/nutrition?query=';

// Smart Emoji Mapper for common foods
const getEmojiForFood = (name: string): string => {
  const n = name.toLowerCase();
  if (n.includes('chicken') || n.includes('meat') || n.includes('mutton')) return '🍗';
  if (n.includes('egg') || n.includes('omelette')) return '🥚';
  if (n.includes('fish') || n.includes('seafood')) return '🐟';
  if (n.includes('rice') || n.includes('biryani') || n.includes('pulao')) return '🍚';
  if (n.includes('bread') || n.includes('toast') || n.includes('roti') || n.includes('chapati') || n.includes('naan')) return '🫓';
  if (n.includes('pizza')) return '🍕';
  if (n.includes('burger') || n.includes('sandwich')) return '🍔';
  if (n.includes('pasta') || n.includes('noodle') || n.includes('spaghetti')) return '🍝';
  if (n.includes('salad') || n.includes('vegetable') || n.includes('spinach')) return '🥗';
  if (n.includes('potato') || n.includes('fries') || n.includes('aloo')) return '🍟';
  if (n.includes('apple')) return '🍎';
  if (n.includes('banana')) return '🍌';
  if (n.includes('orange') || n.includes('citrus')) return '🍊';
  if (n.includes('grape') || n.includes('berry')) return '🍇';
  if (n.includes('milk') || n.includes('shake') || n.includes('smoothie')) return '🥛';
  if (n.includes('coffee') || n.includes('espresso')) return '☕';
  if (n.includes('tea') || n.includes('chai')) return '🍵';
  if (n.includes('cheese') || n.includes('paneer')) return '🧀';
  if (n.includes('chocolate') || n.includes('cake') || n.includes('dessert')) return '🍰';
  if (n.includes('ice cream')) return '🍦';
  if (n.includes('soup') || n.includes('stew') || n.includes('dal') || n.includes('curry')) return '🍲';
  return '🍽️';
};

// Helper to map CalorieNinjas response to our FoodItem format
const mapApiResponseToFoodItem = (apiItem: any): Omit<FoodItem, 'id' | 'timestamp' | 'mealType'> => {
  return {
    name: apiItem.name,
    quantity: `${apiItem.serving_size_g}g`,
    calories: Math.round(apiItem.calories),
    protein: Math.round(apiItem.protein_g),
    carbs: Math.round(apiItem.carbohydrates_total_g),
    fat: Math.round(apiItem.fat_total_g),
    emoji: getEmojiForFood(apiItem.name)
  };
};

const parseFoodLog = async (transcript: string): Promise<Omit<FoodItem, 'id' | 'timestamp' | 'mealType'>[]> => {
  const apiKey = process.env.NUTRITION_API_KEY;

  if (!apiKey) {
    console.warn("No NUTRITION_API_KEY found. Falling back to offline mode.");
    return await parseFoodLogOffline(transcript);
  }

  try {
    const response = await fetch(`${API_URL}${encodeURIComponent(transcript)}`, {
      headers: { 'X-Api-Key': apiKey }
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.items && data.items.length > 0) {
      return data.items.map(mapApiResponseToFoodItem);
    } else {
      // If API returns empty (no food identified), try offline parser as backup
      console.log("API found no items, trying offline parser...");
      return await parseFoodLogOffline(transcript);
    }

  } catch (error) {
    console.error("Nutrition API Error:", error);
    // Fallback to offline if API fails
    return await parseFoodLogOffline(transcript);
  }
};

export const nutritionService = {
  parseFoodLog
};