import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function AIScreening() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // 🎯 Catch the candidate data passed from the Dashboard button!
  const candidate = location.state?.candidate;

  // If you refresh the page or come here without clicking a candidate
  if (!candidate) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center h-[80vh] text-center p-8">
        <span className="text-6xl mb-4">🤖</span>
        <h2 className="text-2xl font-bold text-[#111827]">Neural Engine Standby</h2>
        <p className="text-[#6B7280] mt-2 mb-6">Select a candidate from the Dashboard to view their deep analysis.</p>
        <button 
          onClick={() => navigate('/dashboard')}
          className="bg-[#111827] text-white px-6 py-2 rounded-lg hover:bg-[#374151] transition"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header Profile Section */}
      <div className="bg-gradient-to-r from-[#111827] to-[#1F2937] rounded-2xl p-8 shadow-lg flex justify-between items-center mb-8">
        <div className="flex items-center gap-6">
          <img 
            src={`https://ui-avatars.com/api/?name=${candidate.name.replace(' ', '+')}&size=128&background=E5C98B&color=111827`} 
            className="w-24 h-24 rounded-full border-4 border-[#E5C98B] shadow-xl" 
            alt={candidate.name} 
          />
          <div>
            <h1 className="text-3xl font-extrabold text-white mb-1">{candidate.name}</h1>
            <p className="text-[#9CA3AF] text-lg">{candidate.role}</p>
            <div className="flex gap-2 mt-3">
              {candidate.tags && candidate.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-white/10 text-[#E5C98B] rounded-full text-xs font-semibold border border-white/20">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 p-6 rounded-xl border border-white/20 text-center backdrop-blur-sm">
          <p className="text-[#9CA3AF] text-xs font-bold uppercase tracking-wider mb-1">Total Match Score</p>
          <div className="text-5xl font-black text-[#E5C98B]">{candidate.score}%</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {/* Strengths Column */}
        <section className="bg-white border border-[#E5E7EB] rounded-2xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-[#DCFCE7] text-[#059669] p-2 rounded-lg text-xl">🚀</span>
            <h2 className="text-xl font-bold text-[#111827]">Verified Strengths</h2>
          </div>
          <ul className="space-y-4">
            {candidate.strengths && candidate.strengths.length > 0 ? candidate.strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-3 p-4 bg-[#F9FAFB] rounded-xl border border-[#F3F4F6]">
                <span className="text-[#059669] font-bold mt-0.5">✓</span> 
                <span className="text-[#374151] font-medium leading-relaxed">{s}</span>
              </li>
            )) : <p className="text-[#6B7280]">No distinct strengths extracted.</p>}
          </ul>
        </section>

        {/* Weaknesses Column */}
        <section className="bg-white border border-[#E5E7EB] rounded-2xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-[#FEF2F2] text-[#DC2626] p-2 rounded-lg text-xl">⚠️</span>
            <h2 className="text-xl font-bold text-[#111827]">Critical Flags & Gaps</h2>
          </div>
          <ul className="space-y-4">
            {candidate.weaknesses && candidate.weaknesses.length > 0 ? candidate.weaknesses.map((w, i) => (
              <li key={i} className="flex items-start gap-3 p-4 bg-[#FEF2F2]/50 rounded-xl border border-[#FEE2E2]">
                <span className="text-[#DC2626] font-bold mt-0.5">!</span> 
                <span className="text-[#374151] font-medium leading-relaxed">{w}</span>
              </li>
            )) : <p className="text-[#059669]">No major flags detected by the AI.</p>}
          </ul>
        </section>
      </div>
    </div>
  );
}