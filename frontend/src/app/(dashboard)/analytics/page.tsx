'use client';
import { motion } from 'framer-motion';

export default function Analytics() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Career Analytics</h1>
        <p className="text-gray-400">Track your progress over time.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#1e293b] p-6 rounded-2xl border border-white/5 h-64 flex flex-col justify-between relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div>
            <h3 className="text-lg font-bold">Skill Growth</h3>
            <p className="text-sm text-gray-400">Your technical proficiency over 6 months</p>
          </div>
          <div className="flex items-end justify-between h-32 gap-2 mt-4">
             {/* Mock Chart Bars */}
             {[40, 50, 45, 60, 75, 85].map((h, i) => (
               <div key={i} className="w-full bg-blue-500/20 rounded-t-sm transition-all duration-1000 relative group-hover:bg-blue-500/40" style={{ height: `${h}%` }}>
                 <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 text-xs opacity-0 group-hover:opacity-100 text-blue-300 transition-opacity">{h}%</div>
               </div>
             ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#1e293b] p-6 rounded-2xl border border-white/5 h-64 flex flex-col justify-between relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-t from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div>
            <h3 className="text-lg font-bold">Resume Score Improvement</h3>
            <p className="text-sm text-gray-400">Score changes based on AI suggestions</p>
          </div>
          <div className="flex justify-between items-end h-32 relative">
             {/* Mock Line Chart */}
             <svg className="absolute w-full h-full text-purple-500 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0,80 L20,70 L40,75 L60,40 L80,30 L100,10" fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
             </svg>
             <div className="w-full flex justify-between absolute bottom-0">
                {[65, 72, 70, 85, 88, 92].map((s, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-white relative z-10 shadow-[0_0_10px_rgba(255,255,255,0.8)]" style={{ marginBottom: `${s}%` }}></div>
                ))}
             </div>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>V1</span><span>V2</span><span>V3</span><span>V4</span><span>V5</span><span>Current</span>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#1e293b] p-6 rounded-2xl border border-white/5"
      >
        <h3 className="text-lg font-bold mb-4">Recent Milestones</h3>
        <ul className="space-y-4">
          <li className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
            <div className="w-10 h-10 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-xl">🏆</div>
            <div>
              <h4 className="font-bold text-white">Achieved 85% ATS Score</h4>
              <p className="text-sm text-gray-400">June 12, 2026</p>
            </div>
          </li>
          <li className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xl">🎓</div>
            <div>
              <h4 className="font-bold text-white">Completed Network Security Fundamentals</h4>
              <p className="text-sm text-gray-400">May 30, 2026</p>
            </div>
          </li>
        </ul>
      </motion.div>
    </div>
  );
}
