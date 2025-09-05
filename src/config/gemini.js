import { GoogleGenAI } from "@google/genai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error(
    "VITE_GEMINI_API_KEY is not defined in environment variables"
  );
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

async function runChat(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: prompt,
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
    });

    console.log(response.text);
    return response.text;
  } catch (error) {
    console.error("Error:", error);
  }
}
export default runChat;
