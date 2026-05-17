import React, { useState, useEffect } from 'react';

export default function Analytics() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/candidates`)
      .then(res => res.json())
      .then(data => {
        setCandidates(data.candidates || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center h-full">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-[#3B82F6] border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-[#6B7280] font-bold">Compiling Hiring Metrics...</p>
        </div>
      </div>
    );
  }

  // --- 🧠 CRUNCHING THE DATA ---
  const total = candidates.length;
  
  // 1. Average Score
  const avgScore = total > 0 
    ? Math.round(candidates.reduce((acc, c) => acc + c.score, 0) / total) 
    : 0;

  // 2. Funnel Metrics
  const qualified = candidates.filter(c => c.score >= 50).length; // Over 50%
  const topMatches = candidates.filter(c => c.score >= 80).length; // Over 80%

  // 3. Top AI Tags (Extracting the most common skills found)
  const tagCounts = {};
  candidates.forEach(c => {
    c.tags.forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });
  const topTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1]) // Sort by frequency
    .slice(0, 5); // Take top 5

  return (
    <div className="p-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#111827] mb-2">Hiring Analytics</h1>
        <p className="text-[#6B7280]">Macro-level insights across all processed candidates.</p>
      </div>

      {/* TOP METRIC CARDS */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm flex flex-col justify-center items-center text-center">
          <p className="text-[#6B7280] text-xs font-bold uppercase tracking-wider mb-2">Average Match Score</p>
          <div className="text-5xl font-black text-[#111827]">{avgScore}%</div>
          <p className="text-[#059669] text-sm mt-2 font-medium">↑ AI baseline healthy</p>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm flex flex-col justify-center items-center text-center">
          <p className="text-[#6B7280] text-xs font-bold uppercase tracking-wider mb-2">Total Processed</p>
          <div className="text-5xl font-black text-[#3B82F6]">{total}</div>
          <p className="text-[#6B7280] text-sm mt-2 font-medium">Resumes Scanned</p>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm flex flex-col justify-center items-center text-center">
          <p className="text-[#6B7280] text-xs font-bold uppercase tracking-wider mb-2">Top Tier Candidates</p>
          <div className="text-5xl font-black text-[#D97706]">{topMatches}</div>
          <p className="text-[#6B7280] text-sm mt-2 font-medium">Scored 80% or higher</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        
        {/* LEFT: THE HIRING FUNNEL */}
        <section className="bg-white border border-[#E5E7EB] rounded-2xl p-8 shadow-sm">
          <h2 className="text-lg font-bold text-[#111827] mb-6">Candidate Pipeline Funnel</h2>
          
          <div className="flex flex-col items-center gap-4 w-full">
            {/* Step 1: All Candidates */}
            <div className="w-full relative group">
              <div className="h-16 bg-[#1F2937] rounded-lg w-full flex items-center justify-between px-6 transition-all shadow-md">
                <span className="text-white font-bold tracking-wide">1. Total Applicants</span>
                <span className="text-white font-black text-xl">{total}</span>
              </div>
            </div>

            {/* Down Arrow */}
            <div className="text-[#9CA3AF]">⬇</div>

            {/* Step 2: Qualified (>50%) */}
            <div className="w-[85%] relative group">
              <div className="h-16 bg-[#6B7280] rounded-lg w-full flex items-center justify-between px-6 transition-all shadow-md">
                <span className="text-white font-bold tracking-wide">2. Qualified (&gt;50%)</span>
                <span className="text-white font-black text-xl">{qualified}</span>
              </div>
            </div>

            {/* Down Arrow */}
            <div className="text-[#9CA3AF]">⬇</div>

            {/* Step 3: Top Matches (>80%) */}
            <div className="w-[70%] relative group">
              <div className="h-16 bg-gradient-to-r from-[#D97706] to-[#F59E0B] rounded-lg w-full flex items-center justify-between px-6 transition-all shadow-md">
                <span className="text-white font-bold tracking-wide">3. Top Matches (&gt;80%)</span>
                <span className="text-white font-black text-xl">{topMatches}</span>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT: FREQUENT SKILLS BAR CHART */}
        <section className="bg-white border border-[#E5E7EB] rounded-2xl p-8 shadow-sm">
          <h2 className="text-lg font-bold text-[#111827] mb-6">Most Common AI Extracted Skills</h2>
          
          <div className="space-y-5">
            {topTags.length === 0 ? (
              <p className="text-[#6B7280]">Not enough data to map skills yet.</p>
            ) : (
              topTags.map(([tag, count], index) => {
                // Calculate percentage for the bar width
                const percentage = Math.round((count / total) * 100);
                
                return (
                  <div key={index}>
                    <div className="flex justify-between text-sm font-bold text-[#374151] mb-1">
                      <span>{tag}</span>
                      <span>{percentage}% of candidates</span>
                    </div>
                    <div className="w-full bg-[#F3F4F6] rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-[#3B82F6] h-3 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

      </div>
    </div>
  );
}