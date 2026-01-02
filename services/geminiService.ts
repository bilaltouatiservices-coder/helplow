
import { GoogleGenAI, Type } from "@google/genai";
import { ServiceCategory, Provider } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getPriceSuggestion = async (category: ServiceCategory, description: string): Promise<{ fairPrice: number; reasoning: string }> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Estimate a fair price (in USD) for the following service request.
    Category: ${category}
    Description: ${description}
    Respond in JSON format with 'fairPrice' and 'reasoning'.`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          fairPrice: { type: Type.NUMBER },
          reasoning: { type: Type.STRING }
        },
        required: ['fairPrice', 'reasoning']
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    return { fairPrice: 20, reasoning: "Standard rate for basic tasks." };
  }
};

export const generateMockProviders = async (category: ServiceCategory): Promise<Provider[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate 4 realistic service provider profiles for the category: ${category}.
    Include name, rating (3.5 to 5.0), completedJobs (integer), and a short bio.
    Return an array of objects.`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            rating: { type: Type.NUMBER },
            completedJobs: { type: Type.INTEGER },
            bio: { type: Type.STRING }
          },
          required: ['name', 'rating', 'completedJobs', 'bio']
        }
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return data.map((p: any, idx: number) => ({
      ...p,
      id: `prov-${idx}-${Date.now()}`,
      categories: [category],
      avatar: `https://picsum.photos/seed/${p.name}/150/150`
    }));
  } catch (e) {
    return [];
  }
};
