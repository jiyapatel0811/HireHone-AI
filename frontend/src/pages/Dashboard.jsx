import { useEffect, useState } from "react";
import { Trophy, AlertCircle, ChevronRight, User, Loader2, Search, Trash2 } from "lucide-react";
import { useCandidateStore } from "../store/useCandidateStore";
import CandidateDetails from "../components/CandidateDetails";

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(""); // 🔍 Search State

  const candidates = useCandidateStore((state) => state.candidates);
  const setCandidates = useCandidateStore((state) => state.setCandidates);
  const setSelectedCandidate = useCandidateStore((state) => state.setSelectedCandidate);

  // --- SYNC WITH MATRIX ---
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/candidates");
        const data = await response.json();
        if (response.ok) {
          setCandidates(data);
        }
      } catch (error) {
        console.error("History fetch failed:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [setCandidates]);

  // --- THE PURGE (DELETE) LOGIC ---
  const deleteCandidate = async (id, e) => {
    e.stopPropagation(); // Don't open details when clicking delete
    if (!window.confirm("Permanently purge this intelligence from the Matrix?")) return;

    try {
      const response = await fetch(`http://localhost:5000/api/candidates/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        // Update local state instantly
        setCandidates(candidates.filter((c) => (c._id || c.id) !== id));
      }
    } catch (error) {
      alert("Failed to delete candidate.");
    }
  };

  // --- NEURAL SEARCH FILTER ---
  const filteredCandidates = candidates.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- DYNAMIC CALCULATIONS ---
  const topCandidate = filteredCandidates.length > 0 
    ? filteredCandidates.reduce((prev, current) => (prev.score > current.score) ? prev : current)
    : null;

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-neutral-500 gap-4">
        <Loader2 className="animate-spin text-blue-500" size={40} />
        <p className="font-mono text-sm tracking-widest uppercase italic">Syncing Matrix History...</p>
      </div>
    );
  }

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <CandidateDetails />

      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-4xl font-black text-white tracking-tighter">Candidate Matrix</h2>
          <p className="text-neutral-500 mt-2 font-medium">Real-time AI evaluation of your talent pool.</p>
        </div>
        
        <div className="flex flex-col items-end gap-4 w-full md:w-auto">
          {topCandidate && (
            <div className="bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-xl flex items-center gap-3 animate-pulse">
              <Trophy size={18} className="text-blue-400" />
              <span className="text-sm font-bold text-blue-400">
                Top Match: {topCandidate.name} ({topCandidate.score}%)
              </span>
            </div>
          )}

          {/* 🔍 SEARCH BAR COMPONENT */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
            <input 
              type="text"
              placeholder="Search by name or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0f0f0f] border border-neutral-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all shadow-inner"
            />
          </div>
        </div>
      </div>

      <div className="bg-[#0f0f0f] border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-900/50 border-b border-neutral-800 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500">
                <th className="p-5">Profile</th>
                <th className="p-5">AI Logic Score</th>
                <th className="p-5">Strengths</th>
                <th className="p-5">Critical Red Flags</th>
                <th className="p-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/50">
              {filteredCandidates.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-32 text-center">
                    <p className="text-neutral-600 font-mono text-sm">No intelligence found matching your query.</p>
                  </td>
                </tr>
              ) : (
                filteredCandidates.map((candidate) => (
                  <tr key={candidate._id || candidate.id} className="hover:bg-blue-500/[0.02] transition-all group">
                    <td className="p-5">
                      <div className="flex items-center gap-4">
                        <div className="h-11 w-11 rounded-xl bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-500 group-hover:border-blue-500/50 group-hover:text-blue-400 transition-colors">
                          <User size={22} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-neutral-200">{candidate.name}</p>
                          <p className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider">{candidate.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <span className={`text-xl font-black ${
                          candidate.score >= 85 ? "text-green-400" : 
                          candidate.score >= 60 ? "text-yellow-500" : "text-red-500"
                        }`}>
                          {candidate.score}
                        </span>
                        <div className="w-16 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-1000 ${
                              candidate.score >= 85 ? "bg-green-400" : 
                              candidate.score >= 60 ? "bg-yellow-500" : "bg-red-500"
                            }`}
                            style={{ width: `${candidate.score}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="flex flex-wrap gap-2">
                        {candidate.strengths.slice(0, 2).map((str, i) => (
                          <span key={i} className="px-2 py-1 bg-neutral-800 text-neutral-300 border border-neutral-700 text-[10px] rounded-md font-bold uppercase">
                            {str}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="flex flex-wrap gap-2">
                        {candidate.weaknesses.slice(0, 1).map((weak, i) => (
                          <span key={i} className="px-2 py-1 bg-red-500/5 text-red-500/70 border border-red-500/10 text-[10px] rounded-md font-bold uppercase flex items-center gap-1">
                            <AlertCircle size={10} /> {weak}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-5 text-right">
                      <div className="flex justify-end gap-2">
                        {/* 🗑️ DELETE BUTTON */}
                        <button 
                          onClick={(e) => deleteCandidate(candidate._id || candidate.id, e)}
                          className="text-neutral-600 hover:text-red-500 p-2 rounded-xl hover:bg-red-500/10 transition-all"
                          title="Purge Candidate"
                        >
                          <Trash2 size={18} />
                        </button>
                        
                        {/* 🔍 DETAILS BUTTON */}
                        <button 
                          onClick={() => setSelectedCandidate(candidate)}
                          className="text-neutral-500 hover:text-white p-2 rounded-xl hover:bg-neutral-800 transition-all"
                          title="View Intelligence"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}