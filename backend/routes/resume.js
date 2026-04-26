const express = require('express');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const Groq = require('groq-sdk');
const { protect } = require('../middleware/auth');
const mongoose = require('mongoose');
const Resume = require('../models/Resume');
const router = express.Router();

function getGroqClient() {
    return new Groq({ apiKey: process.env.GROQ_API_KEY });
}

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.post('/analyze', protect, upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        
        // Parse PDF
        const pdfData = await pdfParse(req.file.buffer);
        const resumeText = pdfData.text;

        // Call Groq to analyze resume
        // Mock response if no API key
        if(!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'your_groq_api_key_here') {
             const mockResume = new Resume({
                 userId: req.user.id,
                 extractedText: resumeText.substring(0, 100),
                 resumeScore: 85,
                 suggestions: ['Add measurable achievements', 'Improve project descriptions'],
                 extractedSkills: ['JavaScript', 'React', 'Node.js']
             });
             await mockResume.save();
             return res.json(mockResume);
        }

        const groq = getGroqClient();
        const prompt = `Analyze the following resume and return a JSON object with a score (0-100), an array of suggestions, and an array of extractedSkills. Resume text: ${resumeText.substring(0, 1500)}`;
        
        const response = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [{ role: "user", content: prompt}],
            response_format: { type: "json_object" }
        });

        const analysis = JSON.parse(response.choices[0].message.content);

        const newResume = new Resume({
            userId: req.user.id,
            extractedText: resumeText,
            resumeScore: analysis.score || 70,
            suggestions: analysis.suggestions || [],
            extractedSkills: analysis.extractedSkills || []
        });

        const savedResume = await newResume.save();
        res.json(savedResume);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error analyzing resume' });
    }
});

module.exports = router;
