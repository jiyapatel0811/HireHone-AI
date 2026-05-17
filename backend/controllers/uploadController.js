import { analyzeResumeWithAI } from '../services/geminiService.js'; 
import { calculateMatchScore } from '../services/scoringEngine.js'; 
import Candidate from '../models/Candidate.js';

export const uploadResumes = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No PDF files detected.' });
    }

    const { jobRole, experience, requiredSkills } = req.body;
    let successCount = 0;

    for (const file of req.files) {
      try {
        console.log(`🧠 AI Extracting Data for ${file.originalname}...`);
        
        const base64Pdf = file.buffer.toString('base64');
        
        // STEP 1: AI Fact Extraction
        const aiAnalysis = await analyzeResumeWithAI(
          base64Pdf, 
          jobRole, 
          requiredSkills, 
          experience
        );

        // STEP 2: Deterministic Scoring Engine
        const finalScore = calculateMatchScore(aiAnalysis, requiredSkills, experience);
        console.log(`🧮 Engine Calculated Score: ${finalScore}%`);

        // STEP 3: Database Storage
        const newCandidate = new Candidate({
          name: file.originalname.replace('.pdf', ''), 
          role: jobRole || "Candidate",
          score: finalScore,
          tags: aiAnalysis.tags || [],
          strengths: aiAnalysis.strengths || [],
          weaknesses: aiAnalysis.weaknesses || []
        });

        await newCandidate.save();
        successCount++;

      } catch (fileError) {
        console.error(`❌ Failed on ${file.originalname}:`, fileError.message);
      }
    }

    if (successCount === 0) {
        return res.status(500).json({ error: 'All files failed to process.' });
    }

    res.status(200).json({ success: true, count: successCount });

  } catch (error) {
    console.error('Fatal Error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
};