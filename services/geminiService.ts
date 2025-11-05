import { GoogleGenAI } from "@google/genai";
import type { Recommendation, GroundingSource } from '../types';

// Per coding guidelines, assume API_KEY is always available in the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface GeminiResponse {
  recommendations: Recommendation[];
  sources: GroundingSource[];
}

export async function findHiddenGems(location: string, category: string): Promise<GeminiResponse> {
  const prompt = `
    Find up to 6 hidden gem ${category} in ${location}.
    These should be lesser-known, locally-loved spots, not typical tourist traps.
    Base your recommendations on recent online reviews, social media buzz, and local sentiment.
    For each recommendation, provide a name, a short description explaining why it's a hidden gem, and its address.
    
    IMPORTANT: Format your entire response as a single JSON object with a key "recommendations" which is an array of objects.
    Each object in the array should have the following keys: "name", "description", "address".
    Do not include any text, explanation, or markdown formatting before or after the JSON object itself.
    Example:
    {
      "recommendations": [
        {
          "name": "The Quiet Corner Cafe",
          "description": "A cozy cafe tucked away on a side street, famous for its artisanal coffee and homemade pastries. Locals love it for its calm atmosphere.",
          "address": "123 Hidden Lane, Anytown"
        }
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```|({[\s\S]*})/);
    if (!jsonMatch) {
      throw new Error("Failed to find JSON in the AI's response.");
    }

    const jsonString = jsonMatch[1] || jsonMatch[2];
    const parsedResponse = JSON.parse(jsonString);

    if (!parsedResponse.recommendations || !Array.isArray(parsedResponse.recommendations)) {
      throw new Error("Invalid JSON structure received from AI.");
    }

    const sources: GroundingSource[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks
        ?.map(chunk => chunk.web)
        .filter((web): web is { uri: string; title: string } => !!(web && web.uri && web.title)) || [];

    return {
      recommendations: parsedResponse.recommendations,
      sources,
    };
  } catch (error) {
    console.error("Error fetching from Gemini API:", error);
    if (error instanceof Error && error.message.includes('JSON')) {
        throw new Error("Could not understand the response from the AI. Please try again.");
    }
    throw new Error("Failed to fetch recommendations. The service may be temporarily unavailable.");
  }
}