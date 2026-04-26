'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-black text-white relative overflow-hidden">
      
      {/* Background Animated Orbs */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl opacity-30 mix-blend-screen" 
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-[28rem] h-[28rem] bg-secondary rounded-full blur-3xl opacity-30 mix-blend-screen" 
      />

      {/* Hero Section */}
      <main className="z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            VidyaMitra
          </h1>
          <p className="text-xl md:text-3xl font-light mb-8 text-gray-300">
            Your AI Career Mentor – Build Better Resumes, Master Interviews, and Land Your Dream Job.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/auth/signup" className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform duration-200 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            Start Your Journey
          </Link>
          <Link href="/auth/login" className="px-8 py-4 bg-transparent border border-white/30 rounded-full font-bold text-lg hover:bg-white/10 transition-colors duration-200">
            Login
          </Link>
        </motion.div>
      </main>

      {/* Features Preview */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="z-10 mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 px-4 max-w-6xl w-full"
      >
        {[
          { title: "AI Resume Analyzer", desc: "Get an ATS score and tailored suggestions." },
          { title: "Smart Skill Gap", desc: "Compare your skills to industry demands." },
          { title: "Interview Trainer", desc: "Practice with our AI mock interview simulator." }
        ].map((feat, i) => (
          <div key={i} className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl hover:bg-white/10 transition-colors">
            <h3 className="text-xl font-bold mb-2 text-blue-300">{feat.title}</h3>
            <p className="text-gray-400">{feat.desc}</p>
          </div>
        ))}
      </motion.section>
    </div>
  );
}
