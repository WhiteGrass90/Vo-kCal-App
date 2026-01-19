import { FoodItem } from "../types";
import { FOOD_DATABASE, DBFoodItem } from "../data/foodDatabase";

const numberMap: { [key: string]: number } = {
  "a": 1, "an": 1, "one": 1, "two": 2, "three": 3, "four": 4, "five": 5, 
  "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10
};

const parseQuantity = (text: string): number => {
  const match = text.match(/^(\d+|\w+)/);
  if (match) {
    const word = match[1].toLowerCase();
    if (!isNaN(parseInt(word))) return parseInt(word);
    if (numberMap[word]) return numberMap[word];
  }
  return 1;
};

const findFoodInDB = (phrase: string): DBFoodItem | null => {
  const lowerPhrase = phrase.toLowerCase();
  for (const item of FOOD_DATABASE) {
    for (const keyword of item.keywords) {
      if (lowerPhrase.includes(keyword)) {
        return item;
      }
    }
  }
  return null;
};

// Heuristic to guess calories if not in DB
const guessNutrients = (name: string) => {
  const n = name.toLowerCase();
  
  // High Calorie Keywords
  if (n.includes('burger') || n.includes('pizza') || n.includes('biryani') || n.includes('pasta') || n.includes('cake') || n.includes('fried') || n.includes('sweet') || n.includes('dessert') || n.includes('chocolate')) {
    return { calories: 400, protein: 10, carbs: 50, fat: 18, emoji: '🍔' };
  }
  
  // Medium Calorie / Meals
  if (n.includes('curry') || n.includes('sandwich') || n.includes('rice') || n.includes('roti') || n.includes('bread') || n.includes('chicken') || n.includes('paneer') || n.includes('egg') || n.includes('fish')) {
    return { calories: 250, protein: 15, carbs: 20, fat: 10, emoji: '🥘' };
  }

  // Low Calorie / Snacks / Fruits / Veg
  if (n.includes('salad') || n.includes('soup') || n.includes('fruit') || n.includes('veg') || n.includes('tea') || n.includes('coffee') || n.includes('apple') || n.includes('banana')) {
    return { calories: 100, protein: 2, carbs: 15, fat: 2, emoji: '🥗' };
  }

  // Default Generic
  return { calories: 150, protein: 5, carbs: 20, fat: 5, emoji: '🍽️' };
};

export const parseFoodLogOffline = async (transcript: string): Promise<Omit<FoodItem, 'id' | 'timestamp' | 'mealType'>[]> => {
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 500));

  const parts = transcript.toLowerCase().split(/,| and | with | plus | \. /);
  const results: Omit<FoodItem, 'id' | 'timestamp' | 'mealType'>[] = [];

  for (const part of parts) {
    const cleanPart = part.trim();
    if (!cleanPart) continue;

    const qty = parseQuantity(cleanPart);
    const dbItem = findFoodInDB(cleanPart);

    if (dbItem) {
      results.push({
        name: dbItem.name,
        quantity: `${qty} x ${dbItem.defaultServing}`,
        calories: dbItem.calories * qty,
        protein: parseFloat((dbItem.protein * qty).toFixed(1)),
        carbs: parseFloat((dbItem.carbs * qty).toFixed(1)),
        fat: parseFloat((dbItem.fat * qty).toFixed(1)),
        emoji: dbItem.emoji
      });
    } else {
      // Fallback: Guess based on name
      const estimatedName = cleanPart.replace(/^\d+\s*/, '').trim(); 
      const finalName = estimatedName.charAt(0).toUpperCase() + estimatedName.slice(1);
      
      if (finalName.length > 1) {
          const guess = guessNutrients(finalName);
          results.push({
            name: finalName,
            quantity: "Est. serving",
            calories: guess.calories * qty,
            protein: guess.protein * qty,
            carbs: guess.carbs * qty,
            fat: guess.fat * qty,
            emoji: guess.emoji
          });
      }
    }
  }

  return results;
};

export const offlineService = {
  parseFoodLog: parseFoodLogOffline
};