import { useState } from "react";
import { useNavigate } from "react-router-dom"; // Fixed Import
import { UploadCloud, FileText, X, Loader2 } from "lucide-react";
import { useCandidateStore } from "../store/useCandidateStore"; // Fixed Import

export default function Analyze() {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  
  const navigate = useNavigate(); // Hook must be inside the component
  const setCandidates = useCandidateStore((state) => state.setCandidates); // Store hook inside component

  // Handle the drag hover states
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // Handle the actual file drop
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFiles = Array.from(e.dataTransfer.files).filter(f => f.type === "application/pdf");
      setFiles((prev) => [...prev, ...droppedFiles].slice(0, 10));
    }
  };

  // Handle manual click-to-upload
  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const selectedFiles = Array.from(e.target.files).filter(f => f.type === "application/pdf");
      setFiles((prev) => [...prev, ...selectedFiles].slice(0, 10));
    }
  };

  const removeFile = (fileName) => {
    setFiles(files.filter(f => f.name !== fileName));
  };

  // THE MASTER UPLOAD BRIDGE
  const handleUpload = async () => {
    if (files.length === 0) return;
    setIsUploading(true);

    const formData = new FormData();
    files.forEach((file) => {
      formData.append("pdfs", file);
    });

    try {
      const response = await fetch("http://localhost:5000/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      
      if (response.ok) {
        // Map the server's text preview into our Zustand dashboard state
        const newCandidates = data.preview.map((p, index) => ({
          id: Date.now() + index,
          name: p.name,
          role: "Software Engineer",
          score: "...", // Loading state for score
          strengths: ["Text Extracted"],
          weaknesses: ["Pending AI Analysis"]
        }));

        setCandidates(newCandidates); // Save to Global Store
        navigate("/"); // Auto-redirect to Dashboard
      } else {
        alert("Upload failed. Server error.");
      }
    } catch (error) {
      console.error("Network error:", error);
      alert("Could not connect to the backend server.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white tracking-tight">AI Resume Analysis</h2>
        <p className="text-neutral-400 mt-2">Upload up to 10 software engineering resumes (PDF only).</p>
      </div>

      <div 
        className={`relative border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center transition-all ${
          dragActive ? "border-blue-500 bg-blue-500/10" : "border-neutral-700 bg-neutral-900/50 hover:bg-neutral-800/50"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          type="file" multiple accept="application/pdf" onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className="bg-neutral-800 p-4 rounded-full mb-4">
          <UploadCloud size={32} className={dragActive ? "text-blue-400" : "text-neutral-400"} />
        </div>
        <p className="text-lg text-neutral-200 font-medium mb-1 text-center">Drag and drop your PDFs here</p>
        <p className="text-sm text-neutral-500">or click to browse from your computer</p>
      </div>

      {files.length > 0 && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-4">
            Queued for Analysis ({files.length}/10)
          </h3>
          <div className="space-y-3">
            {files.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-neutral-900 border border-neutral-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="text-blue-500" size={20} />
                  <span className="text-sm text-neutral-200 font-medium">{file.name}</span>
                </div>
                <button 
                  onClick={() => removeFile(file.name)} 
                  className="text-neutral-500 hover:text-red-400 transition-colors"
                  disabled={isUploading}
                >
                  <X size={18} />
                </button>
              </div>
            ))}
          </div>
          
          <button 
            onClick={handleUpload}
            disabled={isUploading}
            className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-700 text-white font-semibold rounded-lg transition-colors flex justify-center items-center gap-2"
          >
            {isUploading ? (
              <><Loader2 className="animate-spin" size={20} /> Transmitting...</>
            ) : (
              "Run AI Matchmaker"
            )}
          </button>
        </div>
      )}
    </div>
  );
}