
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAIResponse = async (userMessage: string, history: Message[], scenario: string = "Hôtel de Paris") => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      ...history.map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      })),
      { role: 'user', parts: [{ text: userMessage }] }
    ],
    config: {
      systemInstruction: `Você é um interlocutor francês nativo no cenário: ${scenario}. 
      Responda SEMPRE em francês de forma natural. 
      Se o usuário cometer erros gramaticais graves em francês, forneça uma correção gentil em português no campo 'correction'.
      Retorne um JSON com 'text' (sua resposta em francês) e 'correction' (opcional, contendo original, correct e explanation).`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING },
          correction: {
            type: Type.OBJECT,
            properties: {
              original: { type: Type.STRING },
              correct: { type: Type.STRING },
              explanation: { type: Type.STRING }
            },
            required: ["original", "correct", "explanation"]
          }
        },
        required: ["text"]
      }
    }
  });

  const jsonStr = response.text || "{}";
  return JSON.parse(jsonStr);
};

export const translateText = async (text: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Traduza este texto do francês para o português brasileiro: "${text}"`,
  });
  return response.text || "";
};

export const generateSpeech = async (text: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: `Diga de forma clara e natural: ${text}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' }, // Voz francesa masculina/neutra elegante
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  return base64Audio;
};
