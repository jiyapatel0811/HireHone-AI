import { X, ShieldCheck, AlertTriangle, FileText } from "lucide-react";
import { useCandidateStore } from "../store/useCandidateStore";

export default function CandidateDetails() {
  const selected = useCandidateStore((state) => state.selectedCandidate);
  const setSelected = useCandidateStore((state) => state.setSelectedCandidate);

  if (!selected) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm transition-opacity">
      <div 
        className="w-full max-w-2xl bg-[#0f0f0f] border-l border-neutral-800 h-full shadow-2xl p-8 overflow-y-auto animate-in slide-in-from-right duration-300"
      >
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-3xl font-black text-white">{selected.name}</h2>
            <p className="text-blue-500 font-mono tracking-widest uppercase text-xs mt-1">{selected.role}</p>
          </div>
          <button 
            onClick={() => setSelected(null)}
            className="p-2 hover:bg-neutral-800 rounded-full transition-colors text-neutral-500 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl">
            <p className="text-neutral-500 text-xs font-bold uppercase mb-1">Match Score</p>
            <p className="text-4xl font-black text-white">{selected.score}<span className="text-lg text-neutral-600">/100</span></p>
          </div>
        </div>

        <div className="space-y-6">
          <section>
            <h3 className="flex items-center gap-2 text-sm font-bold text-green-400 uppercase tracking-widest mb-3">
              <ShieldCheck size={18} /> Deep-Dive Strengths
            </h3>
            <ul className="space-y-2">
              {selected.strengths.map((s, i) => (
                <li key={i} className="bg-green-500/5 border border-green-500/10 p-3 rounded-xl text-neutral-300 text-sm italic">
                  "{s}"
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="flex items-center gap-2 text-sm font-bold text-red-400 uppercase tracking-widest mb-3">
              <AlertTriangle size={18} /> Critical Red Flags
            </h3>
            <ul className="space-y-2">
              {selected.weaknesses.map((w, i) => (
                <li key={i} className="bg-red-500/5 border border-red-500/10 p-3 rounded-xl text-neutral-300 text-sm italic">
                  "{w}"
                </li>
              ))}
            </ul>
          </section>

          <section className="pt-6 border-t border-neutral-800">
            <h3 className="flex items-center gap-2 text-sm font-bold text-neutral-500 uppercase tracking-widest mb-3">
              <FileText size={18} /> Raw Intelligence (Extracted Text)
            </h3>
            <div className="bg-neutral-900/50 p-4 rounded-xl text-[11px] font-mono text-neutral-600 leading-relaxed max-h-64 overflow-y-auto whitespace-pre-wrap">
              {selected.rawText || "Full text log not available for this record."}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}