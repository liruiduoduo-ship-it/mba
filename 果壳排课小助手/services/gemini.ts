
import { GoogleGenAI } from "@google/genai";
import { ALL_COURSES } from "../constants";

export async function analyzeSchedule(selectedIds: string[]) {
  const selectedCourses = ALL_COURSES.filter(c => selectedIds.includes(c.id));
  
  const prompt = `
    I am a student in an MBA program. Here is my selected course schedule for the 2025-2026 Spring Term:
    ${JSON.stringify(selectedCourses.map(c => ({ name: c.name, type: c.type, time: c.time })))}
    
    Please analyze this schedule and provide:
    1. A brief summary of the workload (light, moderate, heavy).
    2. Any potential conflicts or busy periods.
    3. Tips for managing the balance between compulsory/core courses and electives.
    Keep the tone professional and encouraging. Respond in Chinese.
  `;

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "暂时无法获取AI建议，请检查网络连接。";
  }
}
