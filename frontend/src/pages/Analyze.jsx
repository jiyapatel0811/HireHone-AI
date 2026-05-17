import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Analyze() {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  // Form State
  const [jobRole, setJobRole] = useState('');
  const [experience, setExperience] = useState('Fresher');
  const [requiredSkills, setRequiredSkills] = useState('');

  // --- Drag and Drop Handlers ---
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files).filter(file => file.type === 'application/pdf');
    setFiles(prev => [...prev, ...droppedFiles].slice(0, 10)); // Max 10 files
  };

  const handleFileInput = (e) => {
    const selectedFiles = Array.from(e.target.files).filter(file => file.type === 'application/pdf');
    setFiles(prev => [...prev, ...selectedFiles].slice(0, 10));
  };

  const removeFile = (indexToRemove) => {
    setFiles(files.filter((_, index) => index !== indexToRemove));
  };

  // --- API Submission ---
  const handleAnalyze = async () => {
    if (files.length === 0) {
      setError('Please upload at least one PDF resume.');
      return;
    }
    if (!jobRole || !requiredSkills) {
      setError('Please fill in the Job Role and Required Skills.');
      return;
    }

    setError('');
    setLoading(true);

    const formData = new FormData();
    formData.append('jobRole', jobRole);
    formData.append('experience', experience);
    formData.append('requiredSkills', requiredSkills);
    files.forEach(file => {
      formData.append('resumes', file);
    });

    try {
const response = await fetch(`${import.meta.env.VITE_API_URL}/api/upload`, {        method: 'POST',
        body: formData, // Browser automatically sets the correct multipart headers
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze resumes.');
      }

      // Success! Send them to the dashboard to see the results.
      setLoading(false);
      navigate('/dashboard');

    } catch (err) {
      console.error(err);
      setError(err.message);
      setLoading(false);
    }
  };

  // --- LOADING STATE (The "Neural Scan" Animation) ---
  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center h-full bg-[#111827] text-white">
        <div className="relative flex items-center justify-center w-48 h-48 mb-8">
          {/* Radar Circles */}
          <div className="absolute w-full h-full border-4 border-[#3B82F6]/30 rounded-full animate-ping"></div>
          <div className="absolute w-3/4 h-3/4 border-4 border-[#E5C98B]/50 rounded-full animate-spin border-t-transparent"></div>
          <div className="absolute w-1/2 h-1/2 border-4 border-[#3B82F6] rounded-full animate-pulse"></div>
          <span className="text-4xl relative z-10">🤖</span>
        </div>
        <h2 className="text-3xl font-black tracking-widest mb-2 text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#E5C98B]">
          NEURAL SCAN IN PROGRESS
        </h2>
        <p className="text-[#9CA3AF] animate-pulse">Processing {files.length} document(s) through Gemini Vision AI...</p>
      </div>
    );
  }

  // --- NORMAL UPLOAD UI ---
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#111827] mb-2">Initialize AI Screening</h1>
        <p className="text-[#6B7280]">Configure the target role and upload resumes for deep neural analysis.</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-[#FEF2F2] border border-[#FEE2E2] rounded-xl text-[#DC2626] font-medium flex items-center gap-2">
          <span>⚠️</span> {error}
        </div>
      )}

      <div className="grid grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Job Configuration Form */}
        <div className="col-span-1 space-y-6 bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm h-fit sticky top-8">
          <h2 className="font-bold text-[#111827] border-b border-[#E5E7EB] pb-3">Target Profile</h2>
          
          <div>
            <label className="block text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-2">Job Role</label>
            <input 
              type="text" 
              value={jobRole}
              onChange={(e) => setJobRole(e.target.value)}
              placeholder="e.g. Data Scientist" 
              className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-2">Experience Level</label>
            <select 
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-all"
            >
              <option value="Fresher">Fresher (0-1 years)</option>
              <option value="Junior">Junior (1-3 years)</option>
              <option value="Mid-Level">Mid-Level (3-5 years)</option>
              <option value="Senior">Senior (5+ years)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-2">Core Skills (Comma separated)</label>
            <textarea 
              value={requiredSkills}
              onChange={(e) => setRequiredSkills(e.target.value)}
              placeholder="Python, Machine Learning, SQL..." 
              rows="4"
              className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-all resize-none"
            ></textarea>
          </div>
        </div>

        {/* RIGHT COLUMN: Drag & Drop Zone */}
        <div className="col-span-2 flex flex-col gap-6">
          
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current.click()}
            className={`
              relative flex flex-col items-center justify-center h-80 rounded-2xl border-2 border-dashed transition-all cursor-pointer overflow-hidden
              ${isDragging ? 'border-[#3B82F6] bg-[#EFF6FF]' : 'border-[#D1D5DB] bg-[#F9FAFB] hover:border-[#9CA3AF] hover:bg-white'}
            `}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileInput} 
              multiple 
              accept=".pdf" 
              className="hidden" 
            />
            
            <div className="text-6xl mb-4 pointer-events-none transition-transform duration-300 transform group-hover:scale-110">
              {isDragging ? '📂' : '📄'}
            </div>
            <h3 className="text-xl font-bold text-[#111827] pointer-events-none mb-1">
              {isDragging ? 'Drop resumes here!' : 'Click or drag PDF resumes here'}
            </h3>
            <p className="text-sm text-[#6B7280] pointer-events-none">Up to 10 files at once</p>

            {/* Subtle background graphic */}
            <div className="absolute -bottom-10 -right-10 text-9xl opacity-5 pointer-events-none">⚙️</div>
          </div>

          {/* File Queue */}
          {files.length > 0 && (
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-4 border-b border-[#E5E7EB] pb-2">
                <h3 className="font-bold text-[#111827]">Upload Queue</h3>
                <span className="bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold px-2 py-1 rounded-md">{files.length} Ready</span>
              </div>
              <ul className="space-y-2 mb-6 max-h-48 overflow-y-auto pr-2">
                {files.map((file, idx) => (
                  <li key={idx} className="flex justify-between items-center p-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg group">
                    <span className="text-sm font-medium text-[#374151] truncate w-[80%] flex items-center gap-2">
                      <span className="text-red-500">📄</span> {file.name}
                    </span>
                    <button 
                      onClick={() => removeFile(idx)}
                      className="text-[#9CA3AF] hover:text-[#DC2626] transition-colors p-1"
                    >
                      ✖
                    </button>
                  </li>
                ))}
              </ul>

              <button 
                onClick={handleAnalyze}
                className="w-full bg-[#111827] text-white font-bold text-lg py-4 rounded-xl hover:bg-[#3B82F6] transition-colors shadow-lg flex items-center justify-center gap-2 group"
              >
                <span>Run Neural Analysis</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}