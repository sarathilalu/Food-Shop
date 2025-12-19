
import { GoogleGenAI, Type } from "@google/genai";
import { MenuItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getChefRecommendation = async (mood: string, menu: MenuItem[]) => {
  const menuSummary = menu.map(item => `${item.name}: ${item.description}`).join('\n');
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user is feeling: ${mood}. Based on our current menu, recommend the best dish and explain why in a warm, welcoming chef's tone.\n\nMenu:\n${menuSummary}`,
    config: {
      temperature: 0.8,
      systemInstruction: "You are the head chef of BistroAI, a high-end modern restaurant. You are friendly, creative, and passionate about food."
    }
  });

  return response.text;
};

export const analyzeFoodImage = async (base64Image: string) => {
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: base64Image,
    },
  };
  
  const textPart = {
    text: "Identify this food and provide a brief nutritional summary (calories, protein, fats, carbs) and suggest a similar item from a generic gourmet menu."
  };

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: { parts: [imagePart, textPart] },
  });

  return response.text;
};

export const getNutritionDetails = async (dishName: string, ingredients: string[]) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the nutritional value of this dish: ${dishName}. Ingredients: ${ingredients.join(', ')}. Provide a concise breakdown of health benefits.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          calories: { type: Type.NUMBER },
          protein: { type: Type.STRING },
          carbs: { type: Type.STRING },
          fats: { type: Type.STRING },
          benefits: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["calories", "protein", "carbs", "fats", "benefits"]
      }
    }
  });

  return JSON.parse(response.text);
};
