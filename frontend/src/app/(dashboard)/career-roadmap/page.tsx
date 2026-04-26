'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';
import axios from 'axios';

export default function CareerRoadmap() {
  const [generating, setGenerating] = useState(false);
  const [roadmap, setRoadmap] = useState<any>(null);

  const generate = async () => {
    try {
      setGenerating(true);
      const token = localStorage.getItem('token');
      const payload = { targetRole: "Cybersecurity Analyst", skills: ["Networking", "Linux"] };
      const res = await axios.post('http://localhost:5000/api/career/roadmap', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRoadmap(res.data.timeline);
    } catch (error) {
      console.error("Failed to generate roadmap", error);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold mb-2">AI Career Roadmap</h1>
          <p className="text-gray-400">Your personalized path to becoming a Cybersecurity Analyst.</p>
        </div>
        {!roadmap && (
          <button 
            onClick={generate}
            disabled={generating}
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-bold shadow-lg shadow-purple-500/20 hover:scale-105 transition-transform"
          >
            {generating ? 'Generating...' : 'Generate Roadmap'}
          </button>
        )}
      </div>

      {roadmap && (
        <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 md:pl-8 space-y-12">
          {roadmap.map((step: any, i: number) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="relative"
            >
              <div className={`absolute -left-[43px] md:-left-[41px] top-1 w-6 h-6 rounded-full border-4 border-[#020617] ${i === 0 ? 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'bg-gray-700'}`}></div>
              <div className={`bg-[#1e293b] p-6 rounded-2xl border ${i === 0 ? 'border-blue-500/50 shadow-lg shadow-blue-500/10' : 'border-white/5'} transition-all`}>
                <span className="text-sm font-bold text-blue-400 mb-2 block">{step.month}</span>
                <h3 className="text-xl font-bold text-white mb-2">{step.task}</h3>
                <p className="text-gray-400">Recommended Focus Area</p>
                {i === 0 && (
                  <button className="mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">Mark as Completed</button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
