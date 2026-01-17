
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { ComponentResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const identifyComponentByText = async (marking: string, pkg: string): Promise<ComponentResult> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Identify the electronic component with marking "${marking}" in package "${pkg}". Provide detailed specifications.`,
    config: {
      systemInstruction: "You are an expert electronics engineer and component database. You identify components based on markings and package types. Be precise. If multiple exist, provide the most likely one based on common usage.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          type: { type: Type.STRING },
          package: { type: Type.STRING },
          marking: { type: Type.STRING },
          description: { type: Type.STRING },
          pinout: { type: Type.ARRAY, items: { type: Type.STRING } },
          equivalents: { type: Type.ARRAY, items: { type: Type.STRING } },
          confidence: { type: Type.NUMBER }
        },
        required: ["name", "type", "package", "marking", "description", "pinout", "equivalents", "confidence"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const identifyComponentByImage = async (base64Image: string, optionalMarking?: string): Promise<ComponentResult> => {
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: base64Image.split(',')[1] || base64Image,
    },
  };
  
  const prompt = optionalMarking 
    ? `Identify this electronic component. The marking on it appears to be "${optionalMarking}".`
    : `Identify this electronic component. Look at the markings, shape, and package type to determine what it is.`;

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: { parts: [imagePart, { text: prompt }] },
    config: {
      systemInstruction: "You are an expert electronics engineer specializing in SMD and Through-hole component identification. Analyze the photo and provide detailed info. Return JSON.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          type: { type: Type.STRING },
          package: { type: Type.STRING },
          marking: { type: Type.STRING },
          description: { type: Type.STRING },
          pinout: { type: Type.ARRAY, items: { type: Type.STRING } },
          equivalents: { type: Type.ARRAY, items: { type: Type.STRING } },
          confidence: { type: Type.NUMBER }
        },
        required: ["name", "type", "package", "marking", "description", "pinout", "equivalents", "confidence"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};
