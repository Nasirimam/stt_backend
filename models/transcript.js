const mongoose = require('mongoose');

const transcriptSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  transcript: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// ✅ lowercase model name
module.exports = mongoose.models.transcript || mongoose.model('transcript', transcriptSchema);
