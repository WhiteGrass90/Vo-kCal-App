import { MacroNutrients } from "../types";

export interface DBFoodItem extends MacroNutrients {
  name: string;
  keywords: string[]; // Variations to match: e.g. ["roti", "chapati", "phulka"]
  defaultServing: string; // e.g. "1 piece", "1 cup"
  emoji: string;
}

// A compressed database of common foods (Indian + Global)
export const FOOD_DATABASE: DBFoodItem[] = [
  // --- BREADS / ROTIS ---
  { name: "Roti / Chapati", keywords: ["roti", "chapati", "phulka", "rotis", "chapatis"], calories: 104, protein: 3, carbs: 22, fat: 0.5, defaultServing: "1 piece", emoji: "🫓" },
  { name: "Paratha (Plain)", keywords: ["paratha", "parantha"], calories: 180, protein: 4, carbs: 28, fat: 6, defaultServing: "1 piece", emoji: "🥞" },
  { name: "Aloo Paratha", keywords: ["aloo paratha", "potato paratha"], calories: 290, protein: 6, carbs: 45, fat: 10, defaultServing: "1 piece", emoji: "🥔" },
  { name: "Naan", keywords: ["naan", "nan"], calories: 260, protein: 8, carbs: 45, fat: 5, defaultServing: "1 piece", emoji: "🍞" },
  { name: "Butter Naan", keywords: ["butter naan"], calories: 320, protein: 8, carbs: 45, fat: 12, defaultServing: "1 piece", emoji: "🧈" },
  { name: "Bread Slice", keywords: ["bread", "toast"], calories: 75, protein: 2, carbs: 14, fat: 1, defaultServing: "1 slice", emoji: "🍞" },

  // --- RICE / GRAINS ---
  { name: "White Rice", keywords: ["rice", "chawal", "bhat", "white rice"], calories: 130, protein: 2.5, carbs: 28, fat: 0.3, defaultServing: "1 bowl (100g)", emoji: "🍚" },
  { name: "Brown Rice", keywords: ["brown rice"], calories: 111, protein: 2.6, carbs: 23, fat: 0.9, defaultServing: "1 bowl (100g)", emoji: "🌾" },
  { name: "Biryani (Chicken)", keywords: ["biryani", "chicken biryani"], calories: 350, protein: 18, carbs: 45, fat: 12, defaultServing: "1 plate", emoji: "🍗" },
  { name: "Biryani (Veg)", keywords: ["veg biryani", "pulao", "pulav"], calories: 280, protein: 6, carbs: 48, fat: 8, defaultServing: "1 plate", emoji: "🥘" },
  { name: "Khichdi", keywords: ["khichdi", "khichri"], calories: 220, protein: 8, carbs: 35, fat: 6, defaultServing: "1 bowl", emoji: "🥣" },
  { name: "Poha", keywords: ["poha", "pohe"], calories: 250, protein: 5, carbs: 45, fat: 8, defaultServing: "1 plate", emoji: "🥣" },
  { name: "Oats", keywords: ["oats", "oatmeal", "porridge"], calories: 150, protein: 5, carbs: 27, fat: 3, defaultServing: "1 bowl", emoji: "🥣" },

  // --- LENTILS / DALS ---
  { name: "Dal (Plain)", keywords: ["dal", "daal", "lentils"], calories: 140, protein: 9, carbs: 20, fat: 3, defaultServing: "1 bowl", emoji: "🥣" },
  { name: "Dal Tadka", keywords: ["dal tadka", "yellow dal"], calories: 180, protein: 9, carbs: 20, fat: 8, defaultServing: "1 bowl", emoji: "🥣" },
  { name: "Dal Makhani", keywords: ["dal makhani", "makhani"], calories: 350, protein: 10, carbs: 25, fat: 22, defaultServing: "1 bowl", emoji: "🍲" },
  { name: "Rajma", keywords: ["rajma", "kidney beans"], calories: 240, protein: 14, carbs: 35, fat: 5, defaultServing: "1 bowl", emoji: "🍲" },
  { name: "Chole", keywords: ["chole", "chana", "chana masala"], calories: 280, protein: 15, carbs: 35, fat: 10, defaultServing: "1 bowl", emoji: "🍲" },

  // --- VEGETABLES / SABZI ---
  { name: "Mixed Sabzi", keywords: ["sabzi", "sabji", "vegetable", "veggies"], calories: 150, protein: 3, carbs: 12, fat: 10, defaultServing: "1 bowl", emoji: "🥗" },
  { name: "Aloo Gobi", keywords: ["aloo gobi"], calories: 180, protein: 4, carbs: 25, fat: 8, defaultServing: "1 bowl", emoji: "🥦" },
  { name: "Bhindi", keywords: ["bhindi", "okra"], calories: 120, protein: 3, carbs: 10, fat: 8, defaultServing: "1 bowl", emoji: "🥒" },
  { name: "Paneer Dish", keywords: ["paneer", "palak paneer", "shahi paneer", "paneer butter masala"], calories: 350, protein: 18, carbs: 12, fat: 28, defaultServing: "1 bowl", emoji: "🧀" },
  { name: "Salad", keywords: ["salad", "cucumber", "tomato"], calories: 50, protein: 1, carbs: 10, fat: 0, defaultServing: "1 plate", emoji: "🥗" },

  // --- NON-VEG ---
  { name: "Chicken Curry", keywords: ["chicken", "chicken curry", "murgh"], calories: 300, protein: 25, carbs: 8, fat: 18, defaultServing: "1 bowl", emoji: "🍗" },
  { name: "Egg (Boiled)", keywords: ["egg", "anda", "boiled egg"], calories: 70, protein: 6, carbs: 0.6, fat: 5, defaultServing: "1 piece", emoji: "🥚" },
  { name: "Omelette", keywords: ["omelette", "omlet"], calories: 150, protein: 12, carbs: 2, fat: 11, defaultServing: "2 eggs", emoji: "🍳" },
  { name: "Fish Curry", keywords: ["fish", "fish curry"], calories: 250, protein: 22, carbs: 6, fat: 15, defaultServing: "1 bowl", emoji: "🐟" },

  // --- FRUITS ---
  { name: "Banana", keywords: ["banana", "kela"], calories: 105, protein: 1.3, carbs: 27, fat: 0.3, defaultServing: "1 medium", emoji: "🍌" },
  { name: "Apple", keywords: ["apple", "seb"], calories: 95, protein: 0.5, carbs: 25, fat: 0.3, defaultServing: "1 medium", emoji: "🍎" },
  { name: "Mango", keywords: ["mango", "aam"], calories: 150, protein: 1, carbs: 38, fat: 0.5, defaultServing: "1 medium", emoji: "🥭" },
  { name: "Orange", keywords: ["orange", "santra"], calories: 62, protein: 1, carbs: 15, fat: 0, defaultServing: "1 medium", emoji: "🍊" },

  // --- DRINKS / SNACKS ---
  { name: "Tea / Chai", keywords: ["tea", "chai"], calories: 80, protein: 2, carbs: 12, fat: 3, defaultServing: "1 cup", emoji: "☕" },
  { name: "Coffee", keywords: ["coffee"], calories: 80, protein: 2, carbs: 12, fat: 3, defaultServing: "1 cup", emoji: "☕" },
  { name: "Milk", keywords: ["milk", "doodh"], calories: 150, protein: 8, carbs: 12, fat: 8, defaultServing: "1 glass", emoji: "🥛" },
  { name: "Biscuit", keywords: ["biscuit", "cookie"], calories: 50, protein: 0.5, carbs: 8, fat: 2, defaultServing: "1 piece", emoji: "🍪" },
  { name: "Samosa", keywords: ["samosa"], calories: 260, protein: 4, carbs: 24, fat: 16, defaultServing: "1 piece", emoji: "🥟" },
  { name: "Dosa", keywords: ["dosa"], calories: 170, protein: 4, carbs: 28, fat: 5, defaultServing: "1 piece", emoji: "🥞" },
  { name: "Idli", keywords: ["idli"], calories: 40, protein: 2, carbs: 8, fat: 0, defaultServing: "1 piece", emoji: "🍚" },
  
  // --- FAST FOOD ---
  { name: "Pizza Slice", keywords: ["pizza"], calories: 280, protein: 10, carbs: 30, fat: 12, defaultServing: "1 slice", emoji: "🍕" },
  { name: "Burger", keywords: ["burger"], calories: 350, protein: 15, carbs: 40, fat: 18, defaultServing: "1 piece", emoji: "🍔" },
  { name: "Pasta", keywords: ["pasta", "macaroni"], calories: 300, protein: 10, carbs: 50, fat: 8, defaultServing: "1 bowl", emoji: "🍝" },
];

export const GENERIC_FOOD: DBFoodItem = { 
  name: "Unknown Item", keywords: [], calories: 150, protein: 5, carbs: 20, fat: 5, defaultServing: "1 serving", emoji: "🍽️" 
};
