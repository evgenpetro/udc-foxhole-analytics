
import { GoogleGenAI, Type } from "@google/genai";
import { LogEntry } from "../types";
import { GEMINI_SYSTEM_PROMPT } from "../constants";

export const analyzeScreenshot = async (base64Image: string): Promise<LogEntry[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { text: GEMINI_SYSTEM_PROMPT },
        {
          inlineData: {
            mimeType: 'image/png',
            data: base64Image.split(',')[1] || base64Image
          }
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            timestamp: { type: Type.STRING },
            user: { type: Type.STRING },
            operationType: { type: Type.STRING },
            isReserve: { type: Type.BOOLEAN },
            quantity: { type: Type.NUMBER },
            itemName: { type: Type.STRING },
            category: { type: Type.STRING },
            unit: { type: Type.STRING },
            rawText: { type: Type.STRING },
            language: { type: Type.STRING }
          },
          required: ["timestamp", "user", "quantity", "itemName"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    return [];
  }
};
