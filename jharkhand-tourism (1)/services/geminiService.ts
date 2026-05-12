
import { GoogleGenAI, Type } from "@google/genai";
import type { ItineraryPlan } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const itinerarySchema = {
  type: Type.OBJECT,
  properties: {
    itinerary: {
      type: Type.ARRAY,
      description: "An array of daily plans for the trip.",
      items: {
        type: Type.OBJECT,
        properties: {
          day: {
            type: Type.INTEGER,
            description: "The day number of the itinerary."
          },
          title: {
            type: Type.STRING,
            description: "A catchy title for the day's plan."
          },
          activities: {
            type: Type.STRING,
            description: "A detailed description of the day's activities and places to visit."
          },
          accommodation: {
            type: Type.STRING,
            description: "A suggestion for accommodation for the night."
          },
        },
        required: ["day", "title", "activities", "accommodation"]
      }
    }
  },
  required: ["itinerary"]
};


export const generateItinerary = async (duration: number, language: string): Promise<ItineraryPlan> => {
  const languagePrompt = language === 'hi' ? 'Respond in Hindi.' : 'Respond in English.';

  const prompt = `Create a detailed ${duration}-day travel itinerary for Jharkhand, India. Focus on a mix of eco-tourism, waterfalls, and cultural sites. For each day, provide a title, a detailed list of activities, and a suggestion for accommodation. ${languagePrompt}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: itinerarySchema,
      },
    });

    const parsedResponse = JSON.parse(response.text);
    return parsedResponse as ItineraryPlan;
  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw new Error("Failed to generate itinerary from Gemini API.");
  }
};
