import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const analyzeTaxLaw = async (lawText: string, userProfile: any) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this tax law change: "${lawText}". 
    The user is a ${userProfile.type} (e.g., salaried, freelancer) earning ${userProfile.income} per year.
    Explain in plain language how it affects them specifically.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          impactLevel: { type: Type.STRING, description: "Low, Medium, High" },
          actionItems: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["summary", "impactLevel", "actionItems"]
      }
    }
  });
  return JSON.parse(response.text || "{}");
};

export const getFinancialAdvice = async (query: string, userContext: any) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `User Query: ${query}. 
    Context: ${JSON.stringify(userContext)}.
    Provide actionable financial advice as "ClearWealth AI Assistant".`,
  });
  return response.text;
};
