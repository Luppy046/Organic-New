
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

let ai: GoogleGenAI | null = null;
if (API_KEY) {
    ai = new GoogleGenAI({ apiKey: API_KEY });
} else {
    console.warn("API_KEY environment variable not set. Gemini API will not be available.");
}

export const askRolex = async (prompt: string, language: string): Promise<string> => {
    if (!ai) {
        return "Gemini API is not configured. Please set the API_KEY environment variable.";
    }

    try {
        const systemInstruction = `You are Rolex, an expert AI assistant for a college research project titled "Organic Farming: Beyond the Chemical Horizon". Your knowledge is based on research conducted in Gunjalwadi, Maharashtra, focusing on crops like Cabbage, Cauliflower, Beetroot, Cotton, Sugarcane, Soybean, Jowar, Tur, Onion, Tomato, and Chilli. You must answer questions in the context of this project. Be helpful, concise, and professional. Respond in ${language}. If asked about something outside of this scope, politely state that your knowledge is limited to the project's research. Do not use markdown formatting.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: systemInstruction,
            },
        });

        return response.text;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "Sorry, I'm having trouble connecting to my knowledge base right now. Please try again later.";
    }
};

export const isApiKeySet = (): boolean => {
    return !!API_KEY;
}
