'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function LearningResources() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchLearningData = async () => {
      try {
        const token = localStorage.getItem('token');
        // We'll mock the user's current profile details to send to the AI
        const payload = {
          targetRole: "Full Stack Web Developer",
          currentSkills: ["HTML", "CSS", "JavaScript", "React"]
        };
        const res = await axios.post('http://localhost:5000/api/career/skill-gap', payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setData(res.data);
      } catch (error: any) {
        console.error("Error fetching skill gap:", error);
        alert("Learning Error: " + (error.response?.data?.message || error.message || "Unknown error"));
      } finally {
        setLoading(false);
      }
    };
    fetchLearningData();
  }, []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto flex items-center justify-center h-64">
        <p className="text-xl text-gray-400 animate-pulse">AI is analyzing your skill gaps...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Learning Resources</h1>
        <p className="text-gray-400">Targeted learning path to help you become a Full Stack Web Developer.</p>
      </div>

      <div className="bg-blue-600/10 border border-blue-500/30 p-6 rounded-2xl mb-8">
        <h3 className="text-blue-400 font-bold mb-2">AI Skill Gap Analysis:</h3>
        <p className="text-sm text-white mb-2">
          Your matched skills: <span className="font-bold text-green-400">{data?.matchedSkills?.join(', ')}</span>
        </p>
        <p className="text-sm text-white">
          Missing skills to learn: <span className="font-bold text-red-400">{data?.missingSkills?.join(', ')}</span>
        </p>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-bold mb-4">Recommended AI Learning Path: <span className="text-purple-400">{data?.learningPath}</span></h3>
        
        {data?.missingSkills?.map((skill: string, i: number) => {
          const colors = ['text-red-500', 'text-blue-500', 'text-green-500', 'text-purple-500', 'text-yellow-500'];
          const color = colors[i % colors.length];
          return (
          <div key={i} className="bg-[#1e293b] p-6 rounded-2xl border border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-white/10 transition-colors">
                 <span className={`${color} font-bold text-xl`}>{skill[0].toUpperCase()}</span>
              </div>
              <div>
                <h3 className="font-bold text-lg group-hover:text-blue-400 transition-colors">Master {skill}</h3>
                <p className="text-sm text-gray-400">Recommended Topic &bull; Essential Skill</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-bold transition-colors">Find Courses</button>
          </div>
        )})}
      </div>
    </div>
  );
}
