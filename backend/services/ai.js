import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Initialize the Gemini Engine
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function testAiConnection() {
    try {
        console.log("🧠 Pinging Gemini AI Engine...");
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: 'You are the core AI for a recruiter platform called HireHone. Respond with exactly one sentence confirming your systems are online and ready to analyze resumes.'
        });

        console.log("\n🤖 GEMINI SAYS:", response.text);
        return true;
    } catch (error) {
        console.error("\n❌ AI Connection Failed:", error);
        return false;
    }
}

// Function to analyze a single resume
export async function analyzeResume(resumeText) {
    try {
        const prompt = `
        You are an elite tech recruiter AI. Analyze the following resume text and extract key candidate data. 
        You MUST respond ONLY with a raw JSON object. Do not use markdown blocks like \`\`\`json. 
        
        Required JSON structure:
        {
          "name": "Candidate's full name",
          "role": "Inferred job title (e.g., Frontend Developer, Data Scientist)",
          "score": A number from 0 to 100 representing overall resume strength,
          "strengths": ["Top strength 1", "Top strength 2", "Top strength 3"],
          "weaknesses": ["Potential area of improvement 1", "Potential area of improvement 2"]
        }

        Resume Text:
        ${resumeText}
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });

        // Parse the AI's text response into an actual JavaScript object
        const aiData = JSON.parse(response.text.trim());
        return aiData;

    } catch (error) {
        console.error("❌ AI Analysis Error:", error);
        // Fallback data if the AI fails to read a weirdly formatted PDF
        return {
            name: "Unknown Candidate",
            role: "Unverified",
            score: 0,
            strengths: ["Needs Review"],
            weaknesses: ["AI parsing failed"]
        };
    }
}