const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resumeFileId: { type: String }, // For a real app, URL from S3/Cloudinary
  extractedText: { type: String },
  resumeScore: { type: Number, default: 0 },
  suggestions: [{ type: String }],
  extractedSkills: [{ type: String }],
  uploadDate: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Resume', resumeSchema);
