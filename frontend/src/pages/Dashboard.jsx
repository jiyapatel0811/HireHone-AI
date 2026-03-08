import { Trophy, TrendingUp, AlertCircle, ChevronRight, User } from "lucide-react";

// This is our Mock Data. Later, this will come directly from our MongoDB database via the AI.
const mockCandidates = [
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

export default function Dashboard() {
  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Candidate Matrix</h2>
          <p className="text-neutral-400 mt-2">AI-ranked software engineering applicants.</p>
        </div>
        <div className="bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-lg flex items-center gap-2">
          <Trophy size={18} className="text-yellow-500" />
          <span className="text-sm font-medium text-neutral-200">Top Match: Alex Mercer</span>
        </div>
      </div>

      {/* The Matrix Table */}
      <div className="bg-[#0f0f0f] border border-neutral-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-900/50 border-b border-neutral-800 text-xs uppercase tracking-wider text-neutral-500">
                <th className="p-4 font-medium">Candidate</th>
                <th className="p-4 font-medium">AI Match Score</th>
                <th className="p-4 font-medium">Top Strengths</th>
                <th className="p-4 font-medium">Key Red Flags</th>
                <th className="p-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {mockCandidates.map((candidate) => (
                <tr key={candidate.id} className="hover:bg-neutral-900/30 transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-neutral-200">{candidate.name}</p>
                        <p className="text-xs text-neutral-500">{candidate.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className={`text-lg font-black ${
                        candidate.score >= 90 ? "text-green-400" : 
                        candidate.score >= 80 ? "text-yellow-400" : "text-red-400"
                      }`}>
                        {candidate.score}/100
                      </span>
                      {candidate.score >= 90 && <TrendingUp size={16} className="text-green-400" />}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      {candidate.strengths.map((str, i) => (
                        <span key={i} className="px-2 py-1 bg-green-500/10 text-green-400 border border-green-500/20 text-xs rounded-md font-medium">
                          {str}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      {candidate.weaknesses.map((weak, i) => (
                        <span key={i} className="px-2 py-1 bg-red-500/10 text-red-400 border border-red-500/20 text-xs rounded-md font-medium flex items-center gap-1">
                          <AlertCircle size={12} /> {weak}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-neutral-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-neutral-800 inline-flex items-center gap-1 text-sm font-medium">
                      Details <ChevronRight size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}