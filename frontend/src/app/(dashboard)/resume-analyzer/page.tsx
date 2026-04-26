'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const analyze = async () => {
    if (!file) return;
    setAnalyzing(true);
    
    try {
      const formData = new FormData();
      formData.append('resume', file);
      
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/resume/analyze', formData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setResults({
        score: res.data.resumeScore,
        suggestions: res.data.suggestions,
        feedback: "Based on our analysis, we extracted " + (res.data.extractedSkills?.length || 0) + " core skills: " + (res.data.extractedSkills || []).join(', ')
      });
    } catch (error) {
      console.error("Failed to analyze resume", error);
      alert("Failed to analyze resume. Please make sure it is a valid PDF.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Resume Analyzer (AI)</h1>
      <p className="text-gray-400 mb-8">Upload your resume and get an instant ATS compatibility score and AI-driven feedback.</p>

      {!results ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#1e293b] rounded-3xl p-12 border-2 border-dashed border-white/20 flex flex-col items-center justify-center text-center transition-colors hover:border-blue-500/50"
        >
          <div className="w-20 h-20 mb-6 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
          </div>
          <h3 className="text-xl font-medium mb-2">Drag & Drop your Resume</h3>
          <p className="text-sm text-gray-400 mb-6">Supports PDF & DOCX (Max 5MB)</p>
          <label className="px-6 py-3 bg-white/10 hover:bg-white/20 cursor-pointer rounded-full font-medium transition-colors">
            Browse Files
            <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={handleUpload} />
          </label>
          
          {file && (
            <div className="mt-6 flex flex-col items-center">
              <p className="text-blue-400 mb-4 font-medium">{file.name}</p>
              <button 
                onClick={analyze}
                disabled={analyzing}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-bold shadow-lg hover:shadow-blue-500/25 transition-all disabled:opacity-50"
              >
                {analyzing ? 'Analyzing with AI...' : 'Analyze Resume'}
              </button>
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Score Card */}
          <div className="md:col-span-1 bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-8 rounded-3xl border border-white/10 flex flex-col items-center justify-center text-center">
            <div className="relative w-48 h-48 flex items-center justify-center mb-6">
              <svg className="absolute w-full h-full -rotate-90">
                <circle cx="96" cy="96" r="88" strokeWidth="12" stroke="#334155" fill="none" />
                <circle cx="96" cy="96" r="88" strokeWidth="12" stroke="#3b82f6" fill="none" strokeDasharray="552.92" strokeDashoffset={552.92 - (552.92 * results.score) / 100} className="transition-all duration-1000" />
              </svg>
              <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                {results.score}
              </div>
            </div>
            <h3 className="text-2xl font-bold">ATS Score</h3>
            <p className="text-gray-400 mt-2 text-sm">Great potential, but needs some optimization.</p>
          </div>

          {/* Details */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-[#1e293b] p-6 rounded-3xl border border-white/10">
              <h3 className="text-lg font-bold mb-4 text-blue-300">AI Suggestions & Feedback</h3>
              <ul className="space-y-3">
                {(results.suggestions || []).map((s: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 bg-white/5 p-3 rounded-lg">
                    <span className="text-purple-400">✨</span>
                    <span className="text-sm font-medium">{s}</span>
                  </li>
                ))}
              </ul>
              {results.feedback && (
                <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
                  <h4 className="font-bold text-blue-400 mb-2">Overall Summary</h4>
                  <p className="text-sm text-gray-300">{results.feedback}</p>
                </div>
              )}
            </div>
            <button 
              onClick={() => setResults(null)}
              className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl font-medium transition-colors border border-white/10"
            >
              Analyze Another Resume
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
