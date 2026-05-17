import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Candidates() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
fetch(`${import.meta.env.VITE_API_URL}/api/candidates`)      .then(res => res.json())
      .then(data => {
        // Sort by highest score first
        const sorted = (data.candidates || []).sort((a, b) => b.score - a.score);
        setCandidates(sorted);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Filter candidates based on the local search bar
  const filteredCandidates = candidates.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center h-full">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-[#3B82F6] border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-[#6B7280] font-bold">Loading Candidate Database...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      
      {/* Page Header & Controls */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-[#111827] mb-2">Candidate Database</h1>
          <p className="text-[#6B7280]">Review and manage all scanned applicants.</p>
        </div>
        
        {/* Local Table Search */}
        <div className="relative w-72">
          <span className="absolute left-3 top-2.5 text-[#9CA3AF]">🔍</span>
          <input 
            type="text" 
            placeholder="Search this list..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-all"
          />
        </div>
      </div>

      {/* The Data Table */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
              <th className="p-4 text-xs font-bold text-[#6B7280] uppercase tracking-wider">Rank</th>
              <th className="p-4 text-xs font-bold text-[#6B7280] uppercase tracking-wider">Candidate Profile</th>
              <th className="p-4 text-xs font-bold text-[#6B7280] uppercase tracking-wider">Target Role</th>
              <th className="p-4 text-xs font-bold text-[#6B7280] uppercase tracking-wider">Match Score</th>
              <th className="p-4 text-xs font-bold text-[#6B7280] uppercase tracking-wider">Top Skills</th>
              <th className="p-4 text-xs font-bold text-[#6B7280] uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {filteredCandidates.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-[#6B7280]">No candidates found matching your search.</td>
              </tr>
            ) : (
              filteredCandidates.map((c, index) => (
                <tr key={c._id} className="hover:bg-[#F3F4F6] transition-colors group">
                  
                  {/* Rank */}
                  <td className="p-4 font-bold text-[#9CA3AF]">
                    #{index + 1}
                  </td>

                  {/* Name & Avatar */}
                  <td className="p-4 flex items-center gap-3">
                    <img 
                      src={`https://ui-avatars.com/api/?name=${c.name.replace(' ', '+')}&background=random`} 
                      className="w-10 h-10 rounded-full border border-gray-200" 
                      alt="avatar" 
                    />
                    <span className="font-bold text-[#111827]">{c.name}</span>
                  </td>

                  {/* Role */}
                  <td className="p-4 text-[#4B5563] font-medium">
                    {c.role}
                  </td>

                  {/* Score Badge */}
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold
                      ${c.score >= 80 ? 'bg-[#DCFCE7] text-[#059669]' : 
                        c.score >= 50 ? 'bg-[#FEF3C7] text-[#D97706]' : 
                        'bg-[#FEE2E2] text-[#DC2626]'}`}
                    >
                      {c.score}% Match
                    </span>
                  </td>

                  {/* Tags */}
                  <td className="p-4">
                    <div className="flex gap-1 flex-wrap">
                      {c.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="px-2 py-1 bg-[#F3F4F6] text-[#4B5563] rounded text-[10px] font-bold uppercase tracking-wider border border-[#E5E7EB]">
                          {tag}
                        </span>
                      ))}
                      {c.tags.length > 3 && <span className="text-xs text-[#9CA3AF] font-bold">+{c.tags.length - 3}</span>}
                    </div>
                  </td>

                  {/* Action Button */}
                  <td className="p-4 text-right">
                    <button 
                      onClick={() => navigate('/ai-screening', { state: { candidate: c } })}
                      className="opacity-0 group-hover:opacity-100 px-4 py-1.5 bg-[#111827] text-white text-sm font-semibold rounded-lg hover:bg-[#374151] transition-all"
                    >
                      View Deep Dive
                    </button>
                  </td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}