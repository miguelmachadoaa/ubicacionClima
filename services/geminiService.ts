import { GoogleGenAI } from "@google/genai";

export const getCityDescription = async (city: string, country: string): Promise<string> => {
  try {
    // Correctamente inicializado para usar la API Key del entorno de ejecución.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Proporciona una descripción breve y atractiva de ${city}, ${country}. Céntrate en sus aspectos más famosos y en lo que la hace única. Redáctalo en un solo párrafo y en español.`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error fetching city description from Gemini:", error);
    return `No se pudo cargar la descripción de ${city}. Inténtalo de nuevo más tarde.`;
  }
};