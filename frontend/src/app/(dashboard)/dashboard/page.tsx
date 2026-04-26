'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

export default function Dashboard() {
  const [stats, setStats] = useState({
    resumeScore: 'N/A',
    skillProgress: 'N/A',
    interviewReadiness: 'N/A'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await axios.get('http://localhost:5000/api/user/dashboard-stats', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(res.data);
      } catch (err) {
        console.error("Failed to load stats", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Resume Score', value: loading ? '...' : stats.resumeScore, change: 'Upload Resume', color: 'from-blue-500 to-cyan-500' },
          { label: 'Skill Progress', value: loading ? '...' : stats.skillProgress, change: 'Set Roadmap', color: 'from-purple-500 to-pink-500' },
          { label: 'Interview Readiness', value: loading ? '...' : stats.interviewReadiness, change: 'Take Mock', color: 'from-orange-500 to-yellow-500' }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-[#1e293b] border border-white/5 relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-20 blur-2xl rounded-full translate-x-1/2 -translate-y-1/2`}></div>
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <h3 className="text-4xl font-bold text-white mb-2">{stat.value}</h3>
            <span className="text-green-400 text-sm font-medium bg-green-400/10 px-2 py-1 rounded-full">{stat.change}</span>
          </motion.div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-[#1e293b] p-6 rounded-2xl border border-white/5"
        >
          <h2 className="text-xl font-bold mb-4 border-b border-white/10 pb-4">Recommended Skills</h2>
          <ul className="space-y-4">
            {['React Native', 'GraphQL', 'AWS CloudFormation'].map((skill, i) => (
              <li key={i} className="flex items-center justify-between">
                <span className="font-medium">{skill}</span>
                <button className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-sm transition-colors">Learn</button>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-[#1e293b] p-6 rounded-2xl border border-white/5"
        >
          <h2 className="text-xl font-bold mb-4 border-b border-white/10 pb-4">Career Growth Tracker</h2>
          <div className="relative h-48 flex items-center justify-center border-t border-b border-white/5">
            {/* Chart placeholder */}
            <p className="text-gray-500 text-sm italic">Analytics Chart Placeholder</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
