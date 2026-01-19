import { FoodItem } from "../types";
import { parseFoodLogOffline } from "./offlineService";

const API_URL = 'https://api.calorieninjas.com/v1/nutrition?query=';
const FALLBACK_API_KEY = 'r+LX6Rx4Iegf4o0O4NSmhg==LrQzjm66CcuddHG2';

// Smart Emoji Mapper for common foods
const getEmojiForFood = (name: string): string => {
  const n = name.toLowerCase();
  if (n.includes('chicken') || n.includes('meat') || n.includes('mutton') || n.includes('steak') || n.includes('beef') || n.includes('pork')) return '🍗';
  if (n.includes('egg') || n.includes('omelette')) return '🥚';
  if (n.includes('fish') || n.includes('seafood') || n.includes('shrimp') || n.includes('prawn')) return '🐟';
  if (n.includes('rice') || n.includes('biryani') || n.includes('pulao') || n.includes('risotto')) return '🍚';
  if (n.includes('bread') || n.includes('toast') || n.includes('roti') || n.includes('chapati') || n.includes('naan') || n.includes('bun') || n.includes('bagel')) return '🫓';
  if (n.includes('pizza')) return '🍕';
  if (n.includes('burger') || n.includes('sandwich') || n.includes('wrap')) return '🍔';
  if (n.includes('pasta') || n.includes('noodle') || n.includes('spaghetti') || n.includes('macaroni')) return '🍝';
  if (n.includes('salad') || n.includes('vegetable') || n.includes('spinach') || n.includes('kale') || n.includes('lettuce')) return '🥗';
  if (n.includes('potato') || n.includes('fries') || n.includes('aloo') || n.includes('chips')) return '🍟';
  if (n.includes('apple')) return '🍎';
  if (n.includes('banana')) return '🍌';
  if (n.includes('orange') || n.includes('citrus') || n.includes('lemon')) return '🍊';
  if (n.includes('grape') || n.includes('berry') || n.includes('strawberry')) return '🍇';
  if (n.includes('milk') || n.includes('shake') || n.includes('smoothie') || n.includes('yogurt')) return '🥛';
  if (n.includes('coffee') || n.includes('espresso') || n.includes('latte') || n.includes('cappuccino')) return '☕';
  if (n.includes('tea') || n.includes('chai') || n.includes('matcha')) return '🍵';
  if (n.includes('cheese') || n.includes('paneer') || n.includes('butter')) return '🧀';
  if (n.includes('chocolate') || n.includes('cake') || n.includes('dessert') || n.includes('cookie') || n.includes('donut') || n.includes('muffin')) return '🍰';
  if (n.includes('ice cream') || n.includes('gelato')) return '🍦';
  if (n.includes('soup') || n.includes('stew') || n.includes('dal') || n.includes('curry') || n.includes('broth')) return '🍲';
  if (n.includes('alcohol') || n.includes('beer') || n.includes('wine') || n.includes('cocktail')) return '🍺';
  return '🍽️';
};

// Helper to map CalorieNinjas response to our FoodItem format
const mapApiResponseToFoodItem = (apiItem: any): Omit<FoodItem, 'id' | 'timestamp' | 'mealType'> => {
  return {
    name: apiItem.name,
    quantity: `${apiItem.serving_size_g}g`, // API returns serving size in grams
    calories: Math.round(apiItem.calories),
    protein: Math.round(apiItem.protein_g),
    carbs: Math.round(apiItem.carbohydrates_total_g),
    fat: Math.round(apiItem.fat_total_g),
    emoji: getEmojiForFood(apiItem.name)
  };
};

const parseFoodLog = async (transcript: string): Promise<Omit<FoodItem, 'id' | 'timestamp' | 'mealType'>[]> => {
  // Use env var or fallback hardcoded key to ensure it works
  const apiKey = (process.env.NUTRITION_API_KEY || FALLBACK_API_KEY).trim();

  try {
    console.log("Fetching nutrition data for:", transcript);
    const response = await fetch(`${API_URL}${encodeURIComponent(transcript)}`, {
      headers: { 'X-Api-Key': apiKey }
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    
    if (data.items && data.items.length > 0) {
      console.log("API Success:", data.items);
      return data.items.map(mapApiResponseToFoodItem);
    } else {
      console.warn("API returned no items. Falling back to offline service.");
      // API worked but found nothing (e.g., gibberish input). Try offline parser as last resort.
      return await parseFoodLogOffline(transcript);
    }

  } catch (error) {
    console.error("Nutrition API Failed:", error);
    // Important: Re-throw if it's a critical error so UI knows, 
    // OR fallback to offline if we want to be resilient.
    // Given the user complaint about 150kcal, let's try offline BUT improve offline service first.
    return await parseFoodLogOffline(transcript);
  }
};

export const nutritionService = {
  parseFoodLog
};