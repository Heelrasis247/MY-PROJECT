import { GoogleGenerativeAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY="AIzaSyCwUcgnsU82vCV9GeJ0ZZIyR6_e-xPErgQ";

const genAI = new GoogleGenerativeAI(apiKey="AIzaSyCwUcgnsU82vCV9GeJ0ZZIyR6_e-xPErgQ");

export async function getResponse(prompt: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  
  const response = await model.generateText({
    input: prompt,
  });

  return response.output_text;
}