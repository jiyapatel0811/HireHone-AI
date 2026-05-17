import dotenv from 'dotenv';
dotenv.config();

import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("🛑 FATAL ERROR: GEMINI_API_KEY is missing from your .env file!");
}

const genAI = new GoogleGenerativeAI(apiKey);

export async function analyzeResume(pdfText, jobDescription) {
  // 🚀 THE MAGIC BULLET: Using the exact model from YOUR authorized list!
  const model = genAI.getGenerativeModel({ 
    model: "gemini-2.5-flash", 
    generationConfig: { responseMimeType: "application/json" }
  });

  const prompt = `
  You are an elite Executive Technical Recruiter AI. 
  Evaluate this candidate's resume against the Job Requirements.

  ---
  RECRUITER'S JOB REQUIREMENTS:
  "${jobDescription}"
  ---
  CANDIDATE'S RAW RESUME TEXT:
  "${pdfText}"
  ---

  YOUR INSTRUCTIONS:
  1. SCORE (0-100): Grade strictly on how perfectly they match the requirements.
  2. TENURE: Do not penalize recent graduates (2025/2026) for lack of experience. 
  3. STRENGTHS: List up to 3 specific strengths matching the JD.
  4. WEAKNESSES: List up to 2 critical missing skills based on the JD.

  OUTPUT STRICTLY AS VALID JSON ONLY. DO NOT ADD MARKDOWN BACKTICKS. ONLY OUTPUT THIS EXACT FORMAT:
  {
    "name": "Candidate Full Name",
    "role": "Current Role or Fresher Tag",
    "score": 85,
    "strengths": ["Strength 1", "Strength 2"],
    "weaknesses": ["Red flag 1", "Red flag 2"]
  }
  `;

  try {
    const result = await model.generateContent(prompt);
    let responseText = result.response.text();
    
    // Safety cleaner: Strips markdown if Gemini accidentally adds it
    responseText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    
    return JSON.parse(responseText);
  } catch (error) {
    console.error("Gemini Brain Failure:", error);
    return {
      name: "AI Parse Error",
      role: "Unknown",
      score: 0,
      strengths: ["Failed to connect to Neural Engine"],
      weaknesses: ["Check API Key or Rate Limits"]
    };
  }
}