'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function SkillGap() {
  const [role, setRole] = useState('Cybersecurity Analyst');
  const [analyzed, setAnalyzed] = useState(false);

  const roles = [
    'Cybersecurity Analyst', 'Data Scientist', 'AI Engineer', 'Software Developer', 'Cloud Engineer'
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Skill Gap Analyzer</h1>
        <p className="text-gray-400">Compare your current skill set with industry demands for your target role.</p>
      </div>

      <div className="bg-[#1e293b] p-6 rounded-2xl border border-white/10 mb-8 flex flex-col md:flex-row gap-4 items-center">
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium mb-2 text-gray-300">Target Job Role</label>
          <select 
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-[#0f172a] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
          >
            {roles.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <button 
          onClick={() => setAnalyzed(true)}
          className="mt-6 w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold transition-colors whitespace-nowrap"
        >
          Analyze Gap
        </button>
      </div>

      {analyzed && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="bg-[#1e293b] p-6 rounded-2xl border border-white/10">
            <h3 className="text-xl font-bold mb-4 text-green-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400"></span> Matched Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Network Security', 'Linux', 'Python'].map(s => (
                <span key={s} className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium border border-green-500/30">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#1e293b] p-6 rounded-2xl border border-white/10">
            <h3 className="text-xl font-bold mb-4 text-red-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-400"></span> Missing Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Penetration Testing', 'Cloud Security (AWS)', 'SIEM'].map(s => (
                <span key={s} className="px-3 py-1 bg-red-500/20 text-red-300 rounded-full text-sm font-medium border border-red-500/30">
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-sm text-gray-400 mb-2">Recommended Learning Path</p>
              <button className="text-blue-400 hover:underline text-sm font-medium">View Master Cloud Security Path &rarr;</button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
