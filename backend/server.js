import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

import uploadRoutes from './routes/uploadRoutes.js'; 
import authRoutes from './auth.js'; 
import Candidate from './models/Candidate.js'; 

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// --- MONGODB CONNECTION ---
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('📦 Connected to MongoDB successfully'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

app.use('/api/upload', uploadRoutes);
app.use('/api/auth', authRoutes);

// --- FETCH CANDIDATES FROM REAL DATABASE ---
app.get('/api/candidates', async (req, res) => {
    try {
        const candidates = await Candidate.find().sort({ createdAt: -1 });
        res.json({ candidates });
    } catch (error) {
        console.error("Error fetching candidates:", error);
        res.status(500).json({ error: "Failed to fetch candidates from database" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 HireHone Neural Engine active on port ${PORT}`);               
});