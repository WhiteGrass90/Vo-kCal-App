import { FoodItem } from "../types";
import { FOOD_DATABASE, GENERIC_FOOD, DBFoodItem } from "../data/foodDatabase";

const numberMap: { [key: string]: number } = {
  "a": 1, "an": 1, "one": 1, "two": 2, "three": 3, "four": 4, "five": 5, 
  "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10
};

const parseQuantity = (text: string): number => {
  // Look for leading numbers "2 roti" or "two roti"
  const match = text.match(/^(\d+|\w+)/);
  if (match) {
    const word = match[1].toLowerCase();
    if (!isNaN(parseInt(word))) return parseInt(word);
    if (numberMap[word]) return numberMap[word];
  }
  return 1; // Default to 1 if no quantity found
};

const findFoodInDB = (phrase: string): DBFoodItem | null => {
  const lowerPhrase = phrase.toLowerCase();
  
  // 1. Exact/Partial keyword match
  // Sort DB by length of keywords to match specific items first (e.g. "aloo paratha" before "paratha")
  for (const item of FOOD_DATABASE) {
    for (const keyword of item.keywords) {
      if (lowerPhrase.includes(keyword)) {
        return item;
      }
    }
  }
  return null;
};

export const parseFoodLogOffline = async (transcript: string): Promise<Omit<FoodItem, 'id' | 'timestamp' | 'mealType'>[]> => {
  // Simulate network delay for realistic feel
  await new Promise(resolve => setTimeout(resolve, 800));

  // 1. Normalize and Split Transcript
  // Split by common separators: "and", ",", "with", "plus"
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
      // Fallback for unknown items
      // Try to capitalize the first word for the name
      const estimatedName = cleanPart.replace(/^\d+\s*/, '').trim(); 
      const finalName = estimatedName.charAt(0).toUpperCase() + estimatedName.slice(1);
      
      if (finalName.length > 2) {
          results.push({
            name: finalName,
            quantity: "Est. serving",
            calories: GENERIC_FOOD.calories,
            protein: GENERIC_FOOD.protein,
            carbs: GENERIC_FOOD.carbs,
            fat: GENERIC_FOOD.fat,
            emoji: "❓"
          });
      }
    }
  }

  return results;
};

export const offlineService = {
  parseFoodLog: parseFoodLogOffline
};
