const mongoose = require("mongoose");

const TranscriptSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  transcript: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// ✅ Prevent OverwriteModelError on hot reloads / multiple imports
module.exports =
  mongoose.models.Transcript || mongoose.model("Transcript", TranscriptSchema);
