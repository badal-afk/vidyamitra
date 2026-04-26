const express = require('express');
const { protect } = require('../middleware/auth');
const mongoose = require('mongoose');
const InterviewSession = require('../models/InterviewSession');
const Groq = require('groq-sdk');
const router = express.Router();

function getGroqClient() {
    return new Groq({ apiKey: process.env.GROQ_API_KEY });
}

router.post('/start', protect, async (req, res) => {
    try {
        const groq = getGroqClient();
        let questionsItems = ["Explain the difference between symmetric and asymmetric encryption.", "How does React fiber work?"];
        
        // Use Groq if key is valid
        if (process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_groq_api_key_here') {
             const prompt = `Generate 3 technical interview questions for a mid-level web developer. Return the output strictly as a JSON array of strings.`;
             const response = await groq.chat.completions.create({
                 model: "llama-3.3-70b-versatile",
                 messages: [{ role: "user", content: prompt}],
                 response_format: { type: "json_object" }
             });
             const parsed = JSON.parse(response.choices[0].message.content);
             // handle both array response and object wrapping an array
             questionsItems = Array.isArray(parsed) ? parsed : (parsed.questions || Object.values(parsed)[0] || questionsItems);
        }

        const session = new InterviewSession({
            userId: req.user.id,
            questions: questionsItems,
            answers: [],
            feedback: [],
            score: 0
        });
        await session.save();
        res.json(session);
    } catch (error) {
        console.error("Error starting interview:", error);
        res.status(500).json({ message: "Server Error: " + error.message });
    }
});

router.post('/answer', protect, async (req, res) => {
    try {
        const { sessionId, answer, questionIndex } = req.body;
        const session = await InterviewSession.findById(sessionId);
        if(!session) {
            return res.status(404).json({ message: "Session not found" });
        }

        let feedbackText = "Great answer, but try to add more technical details.";
        let earnedScore = 10;

        if (process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_groq_api_key_here') {
            const groq = getGroqClient();
            const questionText = session.questions[questionIndex];
            const prompt = `You are evaluating an interview answer.
Question: ${questionText}
Answer: ${answer}
Evaluate the answer and return a JSON object with:
"feedback": a string of constructive feedback (max 2 sentences)
"score": an integer from 0 to 10 evaluating the quality of the answer.`;
            
            const response = await groq.chat.completions.create({
                model: "llama-3.3-70b-versatile",
                messages: [{ role: "user", content: prompt}],
                response_format: { type: "json_object" }
            });
            const evaluation = JSON.parse(response.choices[0].message.content);
            feedbackText = evaluation.feedback || feedbackText;
            earnedScore = evaluation.score !== undefined ? evaluation.score : earnedScore;
        }

        session.answers[questionIndex] = answer;
        session.feedback[questionIndex] = feedbackText;
        session.score += earnedScore;
        await session.save();
        
        res.json({ feedback: session.feedback[questionIndex], score: session.score, answerScore: earnedScore });
    } catch (error) {
        console.error("Error evaluating answer:", error);
        res.status(500).json({ message: "Server Error: " + error.message });
    }
});

module.exports = router;
