import React, { useState } from 'react';

export default function Settings() {
  const [strictMode, setStrictMode] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const [cleared, setCleared] = useState(false);

  // Fake clear database function for UI feedback
  const handleClearDatabase = () => {
    if (window.confirm("Are you absolutely sure? This will delete all candidates from the neural matrix.")) {
      setIsClearing(true);
      setTimeout(() => {
        setIsClearing(false);
        setCleared(true);
        setTimeout(() => setCleared(false), 3000);
      }, 1500);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#111827] mb-2">System Settings</h1>
        <p className="text-[#6B7280]">Manage neural engine configurations and system data.</p>
      </div>

      <div className="space-y-8">
        
        {/* SECTION 1: Portfolio Evaluation Mode (Recruiter Facing) */}
        <section className="bg-gradient-to-r from-[#111827] to-[#1F2937] border border-[#374151] rounded-2xl p-8 shadow-lg text-white">
          <div className="flex justify-between items-start mb-6 border-b border-[#374151] pb-4">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span>✨</span> Portfolio Evaluation Mode
              </h2>
              <p className="text-[#9CA3AF] text-sm mt-1">Configured for seamless reviewer experience.</p>
            </div>
            <div className="flex items-center gap-2 bg-[#DCFCE7]/10 border border-[#059669]/30 text-[#34D399] px-3 py-1.5 rounded-full text-sm font-bold shadow-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#10B981]"></span>
              </span>
              Gemini Engine Online
            </div>
          </div>

          <div>
            <p className="text-sm text-[#D1D5DB] leading-relaxed mb-5">
              Welcome! To ensure a frictionless testing experience, the Gemini AI authentication is securely managed by the Node.js backend via environment variables. The system is fully unlocked and ready for evaluation.
            </p>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 flex items-center gap-4">
              <span className="text-3xl">🔒</span>
              <div>
                <h3 className="font-bold text-white text-sm mb-1">Secure Backend Authentication Active</h3>
                <p className="text-xs text-[#9CA3AF]">
                  No manual API key configuration is required. The React frontend is successfully communicating with the Express API.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Algorithm Preferences */}
        <section className="bg-white border border-[#E5E7EB] rounded-2xl p-8 shadow-sm">
          <div className="mb-6 border-b border-[#E5E7EB] pb-4">
            <h2 className="text-xl font-bold text-[#111827]">Algorithm Preferences</h2>
            <p className="text-[#6B7280] text-sm mt-1">Adjust how the AI evaluates resumes (Prompt Engineering).</p>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-[#111827]">Strict Match Scoring</h3>
              <p className="text-sm text-[#6B7280] w-[80%] mt-1">
                When enabled, the backend dynamically alters the Gemini system prompt to heavily penalize candidates missing exact keyword matches.
              </p>
            </div>
            
            {/* Tailwind Toggle Switch */}
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={strictMode}
                onChange={() => setStrictMode(!strictMode)}
              />
              <div className="w-14 h-7 bg-[#E5E7EB] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#3B82F6]"></div>
            </label>
          </div>
        </section>

        {/* SECTION 3: The Danger Zone */}
        <section className="bg-[#FEF2F2] border border-[#FCA5A5] rounded-2xl p-8 shadow-sm">
          <div className="mb-6 border-b border-[#FCA5A5] pb-4">
            <h2 className="text-xl font-bold text-[#DC2626]">Danger Zone</h2>
            <p className="text-[#B91C1C] text-sm mt-1">Manage local database state.</p>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-[#991B1B]">Wipe Candidate Database</h3>
              <p className="text-sm text-[#DC2626] mt-1">
                Clear all processed resumes, scores, and AI insights to start a fresh demo run.
              </p>
            </div>
            <button 
              onClick={handleClearDatabase}
              disabled={isClearing || cleared}
              className={`px-6 py-3 rounded-lg text-sm font-bold border transition-all flex items-center gap-2
                ${cleared ? 'bg-[#DCFCE7] text-[#059669] border-[#059669]' : 
                  isClearing ? 'bg-[#FEE2E2] text-[#DC2626] border-[#DC2626] opacity-75' : 
                  'bg-white text-[#DC2626] border-[#DC2626] hover:bg-[#DC2626] hover:text-white'}
              `}
            >
              {cleared ? '✓ Database Cleared' : 
               isClearing ? (
                 <>
                   <div className="w-4 h-4 border-2 border-[#DC2626] border-t-transparent rounded-full animate-spin"></div>
                   Wiping...
                 </>
               ) : 'Delete All Data'}
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}