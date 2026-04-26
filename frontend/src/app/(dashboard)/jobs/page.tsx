'use client';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/jobs/recommendations', {
          headers: { Authorization: `Bearer ${token}` }
        });
        // Ensure we always have an array
        setJobs(Array.isArray(res.data) ? res.data : []);
      } catch (error: any) {
        console.error("Failed to fetch jobs", error);
        alert("Jobs Error: " + (error.response?.data?.message || error.message || "Unknown error"));
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto flex items-center justify-center h-64">
        <p className="text-xl text-gray-400 animate-pulse">AI is searching for the best job matches...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Job Recommendations</h1>
        <p className="text-gray-400">Curated opportunities based on your skills and resume and career goals.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#1e293b] p-6 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all group flex flex-col h-full cursor-pointer hover:-translate-y-1 shadow-lg hover:shadow-blue-500/10"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center font-bold text-xl">{job.company ? job.company[0] : 'J'}</div>
              <span className={`px-2 py-1 rounded text-xs font-bold leading-none flex items-center gap-1 ${job.matchPercentage > 80 ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                {job.matchPercentage || job.match || 70}% Match
              </span>
            </div>
            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{job.title}</h3>
            <p className="text-sm text-gray-400 mb-4">{job.company} &bull; {job.location}</p>
            
            <div className="flex flex-wrap gap-2 mb-6 mt-auto">
              {(job.tags || ["AI Matched"]).map((tag: string) => (
                <span key={tag} className="px-2 py-1 bg-[#0f172a] rounded text-xs text-gray-300 border border-white/5">{tag}</span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
              <span className="text-xs text-gray-500">{job.type || 'Full-time'}</span>
              <button className="text-sm font-bold text-blue-400 hover:text-blue-300">Apply Now</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
