import { create } from 'zustand';

// We temporarily store our mock data here. 
// When the backend is ready, this starts as an empty array [].
const initialMockData = [
  {
    id: 1,
    name: "Alex Mercer",
    role: "Senior Full-Stack Developer",
    score: 94,
    strengths: ["Node.js Architecture", "React Performance", "AWS Setup"],
    weaknesses: ["No Python experience", "Short tenure at last job"],
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "Frontend Engineer",
    score: 88,
    strengths: ["Tailwind CSS", "UI/UX Design", "Component Libraries"],
    weaknesses: ["Weak backend knowledge", "Junior level architecture"],
  },
  {
    id: 3,
    name: "Marcus Johnson",
    role: "Backend Engineer",
    score: 72,
    strengths: ["Database Optimization", "MongoDB"],
    weaknesses: ["No React experience", "Poor communication in cover letter"],
  }
];

export const useCandidateStore = create((set) => ({
  candidates: initialMockData, // The actual data
  isAnalyzing: false,          // A loading state for when the AI is thinking
  
  // Actions to update the store from anywhere in the app
  setCandidates: (data) => set({ candidates: data }),
  setIsAnalyzing: (status) => set({ isAnalyzing: status }),
}));