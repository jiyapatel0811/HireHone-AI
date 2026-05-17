import dotenv from 'dotenv';
import path from 'path';
import { generateCacheKey, getFromCache, saveToCache } from './cacheService.js'; // 🚀 Import Cache

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export const analyzeResumeWithAI = async (base64Pdf, jobRole, requiredSkills, experience) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    // 🔥 THE MICROSOFT UPGRADE: Check Cache Before Calling Google
    const cacheKey = generateCacheKey(base64Pdf, jobRole);
    const cachedResult = getFromCache(cacheKey);

    if (cachedResult) {
        console.log('⚡ CACHE HIT: Returning AI analysis from memory (Skipped Google API)');
        return cachedResult;
    }

    const prompt = `
      You are an elite data extraction engine. Read the attached PDF resume and extract the candidate's exact facts based on these requirements.
      JOB REQUIREMENTS: Role: ${jobRole}, Skills: ${requiredSkills}, Experience: ${experience}

      INSTRUCTIONS: Return ONLY a JSON object. Do not calculate a match score.
      {
        "extractedSkills": [<Array of technical skills found in the resume>],
        "yearsOfExperience": <Number, estimate total years of professional experience, default to 0 if fresher>,
        "strengths": [<Array of 2 to 3 strong points matching the JD>],
        "weaknesses": [<Array of 1 to 2 missing critical skills based on the JD>],
        "tags": [<Array of 2 to 4 short classification tags>]
      }
    `;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ 
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "application/pdf", data: base64Pdf } }
          ] 
        }]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Google API Failed");
    }

    const responseText = data.candidates[0].content.parts[0].text;
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
        throw new Error("No JSON found in response.");
    }
    
    const parsedData = JSON.parse(jsonMatch[0]);

    // 🔥 Save the new result to the Cache for next time
    saveToCache(cacheKey, parsedData);
    
    return parsedData;

  } catch (error) {
    console.error("Gemini AI API Error:", error.message);
    if (error.cause) console.error("Exact Network Cause:", error.cause);
    throw new Error("Failed to analyze resume with AI");
  }
};