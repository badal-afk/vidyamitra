const express = require('express');
const { protect } = require('../middleware/auth');
const Resume = require('../models/Resume');
const Groq = require('groq-sdk');
const router = express.Router();

function getGroqClient() {
    return new Groq({ apiKey: process.env.GROQ_API_KEY });
}

router.get('/recommendations', protect, async (req, res) => {
    try {
        // Default mocked fallback
        let jobsData = [
            { title: 'Cybersecurity Intern', company: 'DefendTech Solutions', location: 'Remote', matchPercentage: 82, type: 'Internship', tags: ['Network Security', 'Linux', 'Python'] },
            { title: 'Junior SOC Analyst', company: 'GlobalBank Inc', location: 'New York, NY', matchPercentage: 75, type: 'Full-time', tags: ['SIEM', 'Incident Response'] }
        ];

        if (process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_groq_api_key_here') {
             const groq = getGroqClient();
             // Find latest resume
             const latestResume = await Resume.findOne({ userId: req.user.id }).sort({ uploadDate: -1 });
             const skills = latestResume ? latestResume.extractedSkills.join(', ') : 'general software engineering';

             const prompt = `Based on the following skills: ${skills}, generate 3 relevant job recommendations.
Return a JSON array of objects, where each object has: title, company, location, matchPercentage (number), type (e.g., 'Full-time'), and tags (array of strings).`;
             
             const response = await groq.chat.completions.create({
                 model: "llama-3.3-70b-versatile",
                 messages: [{ role: "user", content: prompt}],
                 response_format: { type: "json_object" }
             });
             
             const parsed = JSON.parse(response.choices[0].message.content);
             jobsData = Array.isArray(parsed) ? parsed : (parsed.jobs || Object.values(parsed)[0] || jobsData);
        }

        res.json(jobsData);
    } catch(error) {
        console.error("Error generating job recommendations:", error);
        res.status(500).json({ message: "Server error generating job recommendations" });
    }
});

module.exports = router;
