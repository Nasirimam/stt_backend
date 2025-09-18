const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer({ dest: "uploads/" });
const { uploadAndTranscribe } = require("../controllers/transcriptController");
const Transcript = require("../models/transcript"); // Import your model

// POST: Upload audio and transcribe
router.post("/upload", upload.single("audio"), uploadAndTranscribe);

// GET: Get all transcripts
router.get("/", async (req, res) => {
  try {
    const transcripts = await Transcript.find().sort({ createdAt: -1 });
    res.json(transcripts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch transcripts" });
  }
});

// DELETE: Delete a transcript by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Transcript.findByIdAndDelete(id);
    res.json({ message: "Transcript deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete transcript" });
  }
});

module.exports = router;
