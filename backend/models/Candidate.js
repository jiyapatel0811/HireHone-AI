import mongoose from 'mongoose';

const candidateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, default: 'Software Engineer' },
  score: { type: Number, default: 0 },
  strengths: [{ type: String }],
  weaknesses: [{ type: String }],
  rawText: { type: String, required: true }, 
  userId: { type: String },  
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Candidate', candidateSchema);