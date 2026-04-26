import { GoogleGenAI } from "@google/genai";

let aiInstance: any = null;

export function getGemini() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

export async function extractTextFromImage(base64Image: string): Promise<string> {
  const ai = getGemini();
  const imagePart = {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64Image.split(",")[1] || base64Image,
    },
  };
  const textPart = {
    text: "You are a medical OCR specialist. Extract all text from this medicine prescription or label. Be extremely precise. Focus on: 1. Medicine Name, 2. Dosage/Strength, 3. Expiry Date (if visible), 4. Patient Name. If no medical text is found, state 'NO_TEXT_FOUND'.",
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: { parts: [imagePart, textPart] },
    });
    
    const result = response.text || "";
    if (result.includes("NO_TEXT_FOUND") || result.trim().length < 5) {
      throw new Error("Medicine info not detected. Ensure the label is clear and well-lit.");
    }
    return result;
  } catch (error: any) {
    console.error("OCR Extraction Error:", error);
    if (error.message?.includes("quota")) {
      throw new Error("System quota exceeded. Please try again later.");
    }
    if (error.message?.includes("fetch")) {
      throw new Error("Network error. Please check your connection.");
    }
    throw error;
  }
}
