import React, { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom'; // 1. Import useOutletContext

export default function Dashboard() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); 
  
  // 2. Catch the search query coming from Layout.jsx
  const { searchQuery } = useOutletContext() || { searchQuery: '' };

  useEffect(() => {
fetch(`${import.meta.env.VITE_API_URL}/api/candidates`)      .then(res => res.json())
      .then(data => {
        const sorted = (data.candidates || []).sort((a, b) => b.score - a.score);
        setCandidates(sorted);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // 3. THE MAGIC: Filter candidates dynamically based on the search query
  const filteredCandidates = candidates.filter(c => {
    if (!searchQuery) return true; // If search is empty, show everyone
    
    const query = searchQuery.toLowerCase();
    // Search by Name, Role, or any of their Tags!
    return (
      c.name.toLowerCase().includes(query) ||
      c.role.toLowerCase().includes(query) ||
      c.tags.some(tag => tag.toLowerCase().includes(query))
    );
  });

  // The #1 Ranked Candidate gets the Top Match Card (from the filtered list!)
  const topCandidate = filteredCandidates.length > 0 ? filteredCandidates[0] : null;

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center h-full">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-[#3B82F6] border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-[#6B7280] font-bold">Syncing with Neural Matrix...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      
      {/* 1. TOP STATS CARDS (Using full candidates list for overall stats) */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {[
          { label: "Total Candidates", value: candidates.length, color: "text-[#111827]" },
          { label: "Top Match Score", value: candidates.length > 0 ? `${candidates[0].score}%` : "0%", color: "text-[#059669]" },
          { label: "Analyzed Today", value: candidates.length, color: "text-[#3B82F6]" },
          { label: "AI Matches Found", value: candidates.filter(c => c.score >= 80).length, color: "text-[#D97706]" }
        ].map((stat, i) => (
          <div key={i} className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-5 shadow-sm">
            <p className="text-[#6B7280] text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {filteredCandidates.length === 0 ? (
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-16 text-center">
          <span className="text-4xl mb-4 block">{searchQuery ? '🕵️‍♂️' : '📭'}</span>
          <h3 className="text-xl font-bold text-[#111827]">
            {searchQuery ? `No matches found for "${searchQuery}"` : 'No Candidates Found'}
          </h3>
          <p className="text-[#6B7280] mt-2">
            {searchQuery ? 'Try searching a different skill, name, or role.' : 'Go to the Analyze page and upload some resumes.'}
          </p>
        </div>
      ) : (
        <div className="flex gap-8 items-start">
          
          <div className="flex-1 flex flex-col gap-8">
            
            <section>
              <h3 className="text-sm font-bold text-[#111827] mb-3">Top Match (from Search Results)</h3>
              <div className="bg-gradient-to-r from-[#F7E7C3] to-[#EED7A1] border border-[#E5C98B] rounded-xl p-6 shadow-sm flex items-center justify-between">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <img src={`https://ui-avatars.com/api/?name=${topCandidate.name.replace(' ', '+')}&background=111827&color=fff`} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" alt="avatar" />
                    <div>
                      <h4 className="text-lg font-bold text-[#111827]">{topCandidate.name}</h4>
                      <p className="text-sm text-[#6B7280]">{topCandidate.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 text-xs font-semibold text-[#111827] flex-wrap max-w-md">
                    {topCandidate.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-[#FFFFFF] rounded-full border border-[#E5C98B] shadow-sm">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3 w-48">
                  <div className="text-4xl font-bold text-[#111827]">{topCandidate.score}%</div>
                  <div className="w-full bg-white/50 h-2 rounded-full overflow-hidden border border-[#E5C98B]/50">
                    <div className="h-full bg-[#B0893C]" style={{ width: `${topCandidate.score}%` }}></div>
                  </div>
                  <button 
                    onClick={() => navigate('/ai-screening', { state: { candidate: topCandidate } })}
                    className="mt-2 bg-white border border-[#E5C98B] text-[#111827] text-sm font-semibold px-4 py-1.5 rounded-lg hover:bg-[#F3F4F6] transition-colors shadow-sm"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-2 gap-8">
              <section>
                <h3 className="text-sm font-bold text-[#111827] mb-3">Live Candidate Ranking</h3>
                <div className="flex flex-col gap-3">
                  {/* Using filteredCandidates here! */}
                  {filteredCandidates.map((c, index) => (
                    <div 
                      key={c._id} 
                      onClick={() => navigate('/ai-screening', { state: { candidate: c } })}
                      className={`bg-[#FFFFFF] border ${index === 0 ? 'border-[#BFDBFE] bg-[#F0F9FF]' : 'border-[#E5E7EB]'} rounded-xl p-4 flex items-center gap-4 shadow-sm hover:border-[#3B82F6] hover:shadow-md transition-all cursor-pointer`}
                    >
                      <div className={`font-bold text-sm w-4 ${index === 0 ? 'text-[#3B82F6]' : 'text-[#9CA3AF]'}`}>#{index + 1}</div>
                      <img src={`https://ui-avatars.com/api/?name=${c.name.replace(' ', '+')}&background=random`} className="w-10 h-10 rounded-full" alt="avatar" />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="text-sm font-bold text-[#111827] truncate w-32">{c.name}</h4>
                          <span className={`text-xs font-bold px-2 py-0.5 rounded ${c.score >= 80 ? 'bg-[#DCFCE7] text-[#059669]' : 'bg-[#F3F4F6] text-[#6B7280]'}`}>
                            {c.score}% Match
                          </span>
                        </div>
                        <p className="text-xs text-[#6B7280] truncate w-40">{c.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-sm font-bold text-[#111827] mb-3">Match Metrics</h3>
                <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-6 shadow-sm h-[280px] flex flex-col justify-end">
                    <div className="relative flex justify-around items-end h-full w-full border-b border-[#E5E7EB] pb-2">
                      <div className="flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                        <span className="text-xs font-bold text-[#1F2937] opacity-0 group-hover:opacity-100 transition-opacity">
                          {topCandidate.score}%
                        </span>
                        <div 
                          className="w-10 bg-[#111827] rounded-t-md transition-all duration-1000 ease-out hover:bg-[#3B82F6]" 
                          style={{ height: `${topCandidate.score}%` }}
                        ></div>
                      </div>
                      <div className="flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                        <span className="text-xs font-bold text-[#6B7280] opacity-0 group-hover:opacity-100 transition-opacity">
                          {Math.max(40, topCandidate.score - 12)}%
                        </span>
                        <div 
                          className="w-10 bg-[#9CA3AF] rounded-t-md transition-all duration-1000 ease-out hover:bg-[#3B82F6]" 
                          style={{ height: `${Math.max(40, topCandidate.score - 12)}%` }}
                        ></div>
                      </div>
                      <div className="flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                        <span className="text-xs font-bold text-[#9CA3AF] opacity-0 group-hover:opacity-100 transition-opacity">
                          {Math.min(98, topCandidate.score + 5)}%
                        </span>
                        <div 
                          className="w-10 bg-[#E5E7EB] rounded-t-md transition-all duration-1000 ease-out hover:bg-[#3B82F6]" 
                          style={{ height: `${Math.min(98, topCandidate.score + 5)}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex justify-around mt-4 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                      <span>Skills</span>
                      <span>Experience</span>
                      <span>Culture</span>
                    </div>
                </div>
              </section>
            </div>
          </div>

          <aside className="w-[300px] shrink-0">
            <h3 className="text-sm font-bold text-[#111827] mb-3">AI Insights Panel</h3>
            <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm sticky top-8">
              <div className="p-5 border-b border-[#F1F5F9] bg-[#FFFFFF]">
                <h4 className="font-bold text-[#111827] mb-4 truncate">{topCandidate.name}'s Analysis</h4>
                
                <div className="mb-5">
                  <h5 className="text-xs font-bold text-[#6B7280] mb-2 uppercase tracking-wider">Strengths</h5>
                  <ul className="space-y-2 text-sm text-[#111827] font-medium">
                    {topCandidate.strengths.length > 0 ? topCandidate.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 leading-tight"><span className="text-[#059669]">✓</span> {s}</li>
                    )) : <li className="text-xs text-[#9CA3AF]">No distinct strengths found.</li>}
                  </ul>
                </div>

                <div>
                  <h5 className="text-xs font-bold text-[#6B7280] mb-2 uppercase tracking-wider">Critical Flags</h5>
                  <ul className="space-y-2 text-sm text-[#111827] font-medium">
                    {topCandidate.weaknesses.length > 0 ? topCandidate.weaknesses.map((w, i) => (
                      <li key={i} className="flex items-start gap-2 leading-tight"><span className="text-[#D97706]">⚠</span> {w}</li>
                    )) : <li className="text-xs text-[#059669]">No major flags detected.</li>}
                  </ul>
                </div>
              </div>
            </div>
          </aside>

        </div>
      )}
    </div>
  );
}