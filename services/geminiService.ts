import { GoogleGenAI, Type } from "@google/genai";
import { FoodItem } from "../types";

const parseFoodLog = async (transcript: string): Promise<Omit<FoodItem, 'id' | 'timestamp' | 'mealType'>[]> => {
  // Access the key injected by Vite
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    console.error("API Key is missing in process.env");
    throw new Error("API Key is missing. Please check your .env file and ensure API_KEY is set.");
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an expert nutritionist for the Indian context. 
      Analyze this food log: "${transcript}".
      
      The input might be in English, Hindi (Devanagari), or Hinglish.
      1. Identify individual food items.
      2. If the quantity is vague, assume a standard Indian serving size.
      3. Estimate calories and macros.
      4. Translate Hindi names to English (e.g., "Seb" -> "Apple"), but keep specific dishes like "Dal Makhani".
      5. Assign a single relevant emoji to each item.
      
      Return a JSON array.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Food name (e.g. 'Butter Naan')" },
              quantity: { type: Type.STRING, description: "Quantity (e.g. '2 pieces')" },
              calories: { type: Type.NUMBER, description: "Total calories" },
              protein: { type: Type.NUMBER, description: "Protein (g)" },
              carbs: { type: Type.NUMBER, description: "Carbohydrates (g)" },
              fat: { type: Type.NUMBER, description: "Fat (g)" },
              emoji: { type: Type.STRING, description: "Single emoji for the food" }
            },
            required: ["name", "quantity", "calories", "protein", "carbs", "fat", "emoji"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    const data = JSON.parse(text);
    return data;

  } catch (error) {
    console.error("Gemini Parsing Error:", error);
    throw error; // Re-throw so the UI can catch it
  }
};

export const geminiService = {
  parseFoodLog
};