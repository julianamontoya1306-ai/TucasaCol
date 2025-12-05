import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
Eres un experto asesor inmobiliario y financiero especializado en el mercado de vivienda de Colombia.
Tu objetivo es ayudar a los usuarios a entender cómo comprar casa en Colombia (VIS, No VIS, VIP).
Conoces sobre:
- Subsidios: Mi Casa Ya, Cajas de Compensación, tasa frech.
- Créditos: Hipotecario vs Leasing Habitacional.
- Trámites: Promesa de compraventa, escrituración, registro, avalúos.
- Bancos colombianos y sus requisitos generales.

Responde de manera amable, profesional y concisa. Si te preguntan por tasas exactas, da rangos aproximados actuales (ej. 10% a 16% EA) pero aclara que dependen del banco.
Usa formato Markdown para listas o negritas.
`;

export const sendMessageToGemini = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const modelId = 'gemini-2.5-flash'; 
    const chat = ai.chats.create({
      model: modelId,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 1000,
      },
      history: history,
    });

    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "Lo siento, no pude generar una respuesta en este momento.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Hubo un error al conectar con el asistente. Por favor intenta nuevamente.";
  }
};