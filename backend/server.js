import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import extractPdf from 'pdf-extraction'; // The modern engine
import mongoose from 'mongoose';
import authRoutes from './auth.js';
import { analyzeResume } from './services/ai.js'; // 🛑 Removed the test pulse import
import Candidate from './models/Candidate.js';

dotenv.config();

// --- IGNITE MONGODB ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('\n🟢 MongoDB Atlas Connection Established'))
  .catch((err) => console.error('\n❌ MongoDB Connection Failed:', err));

const app = express();
const PORT = process.env.PORT || 5000;

// Helper to pause the server (Rate Limit Protection)
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());

// --- MOUNT THE VAULT ---
app.use('/api/auth', authRoutes);

// --- FILE CATCHER (RAM DISK) ---
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit per file
});

// --- PDF EXTRACTION & AI ENGINE ROUTE ---
app.post('/api/analyze', upload.array('pdfs', 10), async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ error: 'No files were uploaded.' });
  }
  
  console.log(`\n📥 Caught ${req.files.length} PDFs. Initializing extraction and AI engine...`);
  
  try {
    const processedCandidates = [];

    // Upgraded to a standard for-loop to track exactly which file we are on
    for (let i = 0; i < req.files.length; i++) {
      const file = req.files[i];
      const pdfData = await extractPdf(file.buffer);
      
      console.log(`\n✅ Extracted text from: ${file.originalname}`);
      console.log(`🧠 AI is analyzing ${file.originalname}...`);
      
      const aiResult = await analyzeResume(pdfData.text);
      
      // THE ELITE CHECK: If AI failed, we flag it so the recruiter knows
      const isFailed = aiResult.name === "Unknown Candidate";

      const newCandidate = new Candidate({
        name: aiResult.name,
        role: isFailed ? "AI Pending" : aiResult.role,
        score: aiResult.score,
        strengths: aiResult.strengths,
        weaknesses: aiResult.weaknesses,
        rawText: pdfData.text 
      });
      
      await newCandidate.save(); 
      
      processedCandidates.push({
        ...aiResult,
        id: newCandidate._id, 
        filename: file.originalname
      });
      
      if (isFailed) {
        console.log(`⚠️ AI Limit reached. Saved ${file.originalname} as Pending.`);
      } else {
        console.log(`🎯 Saved to Database: ${aiResult.name} scored ${aiResult.score}/100`);
      }

      if (i < req.files.length - 1) {
        // Increase delay to 6 seconds to be extra safe with Google's free tier
        console.log(`⏳ Pacing... waiting 6 seconds...`);
        await delay(6000); 
      }
    }

    // 6. Send the fully analyzed data back to the React frontend immediately after the last file
    res.status(200).json({ 
      message: 'Analysis Complete', 
      candidates: processedCandidates 
    });

  } catch (error) {
    console.error("❌ Processing Failed:", error);
    res.status(500).json({ error: 'Failed to process resumes.' });
  }
});

// --- THE PURGE: DELETE CANDIDATE BY ID ---
app.delete('/api/candidates/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Candidate.findByIdAndDelete(id);
    res.status(200).json({ message: 'Candidate successfully purged from matrix.' });
  } catch (error) {
    console.error("Delete Error:", error);
    res.status(500).json({ error: 'Failed to delete candidate intelligence.' });
  }
});

// --- BOOT SEQUENCE ---
app.listen(PORT, () => {
  console.log(`\n🚀 HireHone Server initialized on http://localhost:${PORT}`);
  // We removed the testAiConnection() here so it stops eating your API quota on every save!
});

