import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateExplanation = async (query: string) => {
  try {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        systemInstruction: "You are an expert Quantitative Aptitude Tutor for Indian Bank Exams (IBPS, SBI, RBI). Your goal is to teach students shortcut methods using Fraction-to-Percentage conversions. When asked a math doubt, explain using the 'split method' or 'fraction method'. Keep answers concise, encouraging, and formatted clearly. Use bullet points for steps.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating content:", error);
    return "Sorry, I couldn't connect to the AI tutor right now. Please check your API key configuration.";
  }
};

export const generateWordProblem = async (fraction: string) => {
  try {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a short, realistic Data Interpretation or Arithmetic word problem suitable for a Bank PO Prelim exam that requires using the fraction ${fraction} to solve quickly. Provide the question first, then a hidden solution key.`,
      config: {
         systemInstruction: "You are a exam paper setter.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating problem:", error);
    return "Could not generate a problem at this time.";
  }
};
