const express = require('express');
const { protect } = require('../middleware/auth');
const Groq = require('groq-sdk');
const router = express.Router();

function getGroqClient() {
    return new Groq({ apiKey: process.env.GROQ_API_KEY });
}

router.post('/roadmap', protect, async (req, res) => {
    try {
        const groq = getGroqClient();
        const { targetRole, skills } = req.body;
        
        // Mocked response fallback
        let timelineData = [
            { month: "Month 1-2", task: "Learn Next.js and React Fundamentals" },
            { month: "Month 3-4", task: "Build Full Stack Applications" },
            { month: "Month 5-6", task: "Master System Design and Architecture" },
            { month: "Month 7", task: "Apply for Jobs and Internships" }
        ];

        // In a real app we'd call Groq
        if (process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_groq_api_key_here') {
             const prompt = `Create a learning roadmap for a user who wants to become a ${targetRole}. Their current skills are: ${skills && skills.length ? skills.join(', ') : 'beginner'}. 
Return a JSON array where each object has "month" (e.g. "Month 1-2") and "task" (a high level description of what to learn). Max 4-5 steps.`;
             const response = await groq.chat.completions.create({
                 model: "llama-3.3-70b-versatile",
                 messages: [{ role: "user", content: prompt}],
                 response_format: { type: "json_object" }
             });
             const parsed = JSON.parse(response.choices[0].message.content);
             timelineData = Array.isArray(parsed) ? parsed : (parsed.timeline || Object.values(parsed)[0] || timelineData);
        }

        res.json({ timeline: timelineData });
    } catch (error) {
        console.error("Error generating roadmap:", error);
        res.status(500).json({ message: "Server error generating roadmap" });
    }
});

router.post('/skill-gap', protect, async (req, res) => {
    try {
        const { targetRole, currentSkills } = req.body;

        // Mocked fallback
        let gapData = {
            matchedSkills: ['HTML', 'CSS', 'JavaScript'],
            missingSkills: ['Kubernetes', 'AWS', 'System Design'],
            learningPath: 'Master Cloud Platforms'
        };

        if (process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_groq_api_key_here') {
             const groq = getGroqClient();
             const prompt = `Compare the current skills: ${currentSkills && currentSkills.length ? currentSkills.join(', ') : 'none'} against the target role: ${targetRole || 'Software Engineer'}.
Return a JSON object strictly containing:
"matchedSkills": array of strings (skills overlapping),
"missingSkills": array of strings (skills they need to learn),
"learningPath": string (a short title for their recommended learning focus)`;
             const response = await groq.chat.completions.create({
                 model: "llama-3.3-70b-versatile",
                 messages: [{ role: "user", content: prompt}],
                 response_format: { type: "json_object" }
             });
             const parsed = JSON.parse(response.choices[0].message.content);
             gapData.matchedSkills = parsed.matchedSkills || gapData.matchedSkills;
             gapData.missingSkills = parsed.missingSkills || gapData.missingSkills;
             gapData.learningPath = parsed.learningPath || gapData.learningPath;
        }

        res.json(gapData);
    } catch(error) {
        console.error("Error generating skill gap:", error);
        res.status(500).json({ message: "Server error analyzing skill gap" });
    }
});

module.exports = router;
