const express = require('express');
const { protect } = require('../middleware/auth');
const Resume = require('../models/Resume');
const InterviewSession = require('../models/InterviewSession');
const User = require('../models/User');
const router = express.Router();

router.get('/dashboard-stats', protect, async (req, res) => {
    try {
        const userId = req.user.id;
        
        // Get Resume Stats
        const latestResume = await Resume.findOne({ userId }).sort({ uploadDate: -1 });
        const resumeScore = latestResume ? latestResume.resumeScore : 'N/A';
        
        // Get Interview Stats
        const sessions = await InterviewSession.find({ userId });
        let interviewReadiness = 'N/A';
        if (sessions.length > 0) {
            const totalScore = sessions.reduce((acc, curr) => acc + curr.score, 0);
            // Assuming 3 questions * 10 max score = 30 points possible per session
            // We just use a basic average for the demo
            const avgScore = totalScore / sessions.length; 
            if (avgScore >= 25) interviewReadiness = 'A+';
            else if (avgScore >= 20) interviewReadiness = 'A';
            else if (avgScore >= 15) interviewReadiness = 'B+';
            else if (avgScore >= 10) interviewReadiness = 'B';
            else interviewReadiness = 'Needs Practice';
        }

        // Mock skill progress based on if they have a resume
        const skillProgress = latestResume ? '35%' : 'N/A';

        res.json({
            resumeScore,
            skillProgress,
            interviewReadiness
        });
    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        res.status(500).json({ message: "Server error fetching stats" });
    }
});

router.get('/profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) return res.status(404).json({ message: "User not found" });
        res.json(user);
    } catch(err) {
        res.status(500).json({ message: err.message });
    }
});

router.put('/profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.name = req.body.name || user.name;
        user.education = req.body.education || user.education;
        user.careerGoal = req.body.careerGoal || user.careerGoal;
        // In case they want to update email (would need re-auth in real app, keeping it simple here)
        user.email = req.body.email || user.email;
        
        // Handle skills array
        if (req.body.skills) {
             user.skills = req.body.skills;
        }
        
        // Add location field if they pass it, Mongoose will accept extra fields if strict is false 
        // or we can just append it. To be safe, let's update User schema later, or just save generic
        if (req.body.location) {
             user.location = req.body.location; 
        }

        const updatedUser = await user.save();
        
        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            education: updatedUser.education,
            careerGoal: updatedUser.careerGoal,
            skills: updatedUser.skills,
            location: updatedUser.location
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
