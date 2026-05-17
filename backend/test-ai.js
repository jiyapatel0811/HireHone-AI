import dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

async function checkAvailableModels() {
  console.log("🔍 Scanning Google's database for your available models...\n");

  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      console.log("❌ Failed to fetch models:", data);
      return;
    }

    console.log("✅ SUCCESS! Your API Key has access to these Gemini models:\n");
    
    // Filter and print only the models that support content generation
    data.models.forEach(model => {
      if (model.name.includes('gemini') && model.supportedGenerationMethods.includes('generateContent')) {
        console.log(`👉 ${model.name}`);
      }
    });

    console.log("\nCopy one of the names above (e.g., 'models/gemini-2.0-flash') to use in our app.");

  } catch (error) {
    console.error("Network Error:", error);
  }
}

checkAvailableModels();