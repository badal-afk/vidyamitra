'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

export default function InterviewTrainer() {
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<any>(null);
  
  const [session, setSession] = useState<any>(null);
  const [questionIndex, setQuestionIndex] = useState(0);

  const startInterview = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/interview/start', {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSession(res.data);
      setQuestionIndex(0);
      setStarted(true);
    } catch (error: any) {
      console.error("Failed to start interview", error);
      alert("Interview Start Error: " + (error.response?.data?.message || error.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer || !session) return;
    
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/interview/answer', {
        sessionId: session._id,
        answer: answer,
        questionIndex: questionIndex
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setFeedback({
        score: res.data.answerScore || res.data.score, // show score for current answer
        message: res.data.feedback,
      });
    } catch (error: any) {
      console.error("Failed to submit answer", error);
      alert("Interview Answer Error: " + (error.response?.data?.message || error.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  const nextQuestion = () => {
    if (questionIndex < session.questions.length - 1) {
      setQuestionIndex(questionIndex + 1);
      setAnswer('');
      setFeedback(null);
    } else {
      // Finished
      setStarted(false);
      setSession(null);
      setFeedback(null);
      setAnswer('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">AI Interview Trainer</h1>
        <p className="text-gray-400">Practice behavioral and technical questions.</p>
      </div>

      {!started ? (
        <div className="bg-[#1e293b] p-8 rounded-2xl border border-white/10 text-center flex-1 flex flex-col items-center justify-center">
          <div className="w-24 h-24 bg-blue-500/10 rounded-full flex items-center justify-center mb-6">
            <span className="text-4xl">🎙️</span>
          </div>
          <h2 className="text-2xl font-bold mb-4">Start Mock Interview</h2>
          <p className="text-gray-400 mb-8 max-w-md">The AI will ask you a question based on your target role. You can type or use your microphone (coming soon) to answer.</p>
          <button 
            onClick={startInterview}
            disabled={loading}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-bold shadow-lg hover:shadow-blue-500/25 transition-all disabled:opacity-50"
          >
            {loading ? 'Starting...' : 'Begin Session'}
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#1e293b] p-6 rounded-2xl border border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.1)] relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-t-2xl"></div>
            <span className="text-xs font-bold text-blue-400 tracking-wider uppercase mb-2 block">Technical Question {questionIndex + 1} of {session?.questions?.length}</span>
            <h2 className="text-xl font-bold">{session?.questions?.[questionIndex]}</h2>
          </motion.div>

          <form onSubmit={submitAnswer} className="flex-1 flex flex-col">
            <textarea 
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer here..."
              disabled={loading || feedback}
              className="flex-1 bg-[#0f172a] border border-white/10 rounded-2xl p-6 text-white text-lg focus:outline-none focus:border-purple-500 transition-colors resize-none mb-4 disabled:opacity-50"
            ></textarea>
            
            <div className="flex justify-between items-center">
              <button type="button" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                <span>🎤</span> Use Microphone
              </button>
              <button 
                type="submit" 
                disabled={loading || feedback}
                className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                {loading ? 'Evaluating...' : 'Submit Answer'}
              </button>
            </div>
          </form>

          {feedback && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-[#1e293b] p-6 rounded-2xl border border-green-500/30 mt-4"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-green-400 flex items-center gap-2">
                    ✅ AI Feedback
                  </h3>
                  <p className="text-gray-300 mt-2">{feedback.message}</p>
                </div>
                <div className="text-right">
                  <span className="block text-sm text-gray-400">Score</span>
                  <span className="text-2xl font-black text-white">{feedback.score}/10</span>
                </div>
              </div>
              <button onClick={nextQuestion} className="text-blue-400 text-sm font-medium hover:underline">
                {questionIndex < session.questions.length - 1 ? 'Next Question \u2192' : 'Finish Session \u2192'}
              </button>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
