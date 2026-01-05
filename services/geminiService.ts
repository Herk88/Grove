
import { GoogleGenAI, Type, Modality } from "@google/genai";

export class GeminiService {
  private static getAI() {
    // Guidelines: Always use process.env.API_KEY directly when initializing.
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  static async chat(message: string, history: { role: string, parts: { text: string }[] }[] = []) {
    const ai = this.getAI();
    // Guidelines: Use 'gemini-3-flash-preview' for basic text tasks/chat.
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: "You are an AI assistant for Grove Cleaners & Laundry, Inc., Miami's premier dry cleaning service since 1948. Located in Coral Gables (originally founded in Commodore Plaza). Managed by the same family since 1969. Focus: 'White Glove Services', Commercial (Hotels, Spas, Restaurants), and Residential (Wedding gowns, Linens). Phone: 305-567-9007. Eco-friendly GreenEarth methods. Be professional, helpful, and concise.",
      }
    });
    
    // Guidelines: chat.sendMessage only accepts the message parameter.
    const response = await chat.sendMessage({ message });
    // Guidelines: Access text property directly (not a method).
    return response.text;
  }

  static async getLocalInsight(query: string) {
    const ai = this.getAI();
    // Guidelines: Use 'gemini-3-flash-preview' for text tasks with search.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    // Guidelines: Extract website URLs from groundingChunks.
    return {
      text: response.text,
      links: response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => chunk.web).filter(Boolean) || []
    };
  }

  static async getMapsInfo(query: string, location?: { lat: number, lng: number }) {
    const ai = this.getAI();
    // Guidelines: Maps grounding is only supported in Gemini 2.5 series models.
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: query,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: location ? {
          retrievalConfig: {
            latLng: {
              latitude: location.lat,
              longitude: location.lng
            }
          }
        } : undefined
      },
    });
    // Guidelines: Extract place URLs from groundingChunks.
    return {
      text: response.text,
      places: response.candidates?.[0]?.groundingMetadata?.[0]?.groundingChunks?.map((chunk: any) => chunk.maps).filter(Boolean) || []
    };
  }

  static async generateImage(prompt: string, aspectRatio: "1:1" | "3:4" | "4:3" | "9:16" | "16:9" = "1:1") {
    const ai = this.getAI();
    // Guidelines: Use gemini-2.5-flash-image for general image generation tasks.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: `Luxury editorial photography of: ${prompt}, soft natural Coral Gables sunlight, clean high-end boutique aesthetic, museum-quality lighting.` }] },
      config: {
        imageConfig: {
          aspectRatio
        }
      }
    });

    // Guidelines: Iterate through all parts to find the image part (inlineData).
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString: string = part.inlineData.data;
          return `data:image/png;base64,${base64EncodeString}`;
        }
      }
    }
    return null;
  }
}
