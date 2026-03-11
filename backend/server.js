import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import extractPdf from 'pdf-extraction'; // The modern engine
import authRoutes from './auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mount the security routes
app.use('/api/auth', authRoutes);

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 } 
});

app.get('/api/status', (req, res) => {
  res.status(200).json({ status: 'online', message: 'HireHone Backend Engine is running.' });
});

app.post('/api/analyze', upload.array('pdfs', 10), async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ error: 'No files were uploaded.' });
  }
  
  console.log(`\n📥 Caught ${req.files.length} PDFs. Initializing modern extraction engine...`);
  
  try {
    const extractedResumes = [];

    // Loop through every file caught in RAM
    for (const file of req.files) {
      // Clean, native text extraction
      const pdfData = await extractPdf(file.buffer);
      console.log(`✅ Extracted text from: ${file.originalname} (${pdfData.text.length} characters)`);
      
      extractedResumes.push({
        filename: file.originalname,
        text: pdfData.text, 
      });
    }

    console.log(`\n🚀 Extraction Complete! Ready for AI processing.`);

    // Send a success ping back to the frontend
    res.status(200).json({ 
      message: 'PDFs successfully processed and text extracted.', 
      fileCount: req.files.length,
      preview: extractedResumes.map(r => ({ name: r.filename, snippet: r.text.substring(0, 100) + '...' }))
    });

  } catch (error) {
    console.error("❌ PDF Extraction Failed:", error);
    res.status(500).json({ error: 'Failed to extract text from PDFs.' });
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 HireHone Server initialized on http://localhost:${PORT}`);
});