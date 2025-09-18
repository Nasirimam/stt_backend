const fs = require("fs");
const Transcript = require("../models/Transcript.js");
const { transcribeAudio } = require("../utils/assemblyAI");

exports.uploadAndTranscribe = async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).send("No file uploaded");

    const filePath = file.path;
    const fileName = file.originalname;

    // Check if the file has already been uploaded
    const existing = await Transcript.findOne({ filename: fileName });
    if (existing) {
      // Delete the uploaded temp file
      fs.unlinkSync(filePath);
      return res
        .status(400)
        .json({ error: "This audio file has already been uploaded." });
    }

    // Transcribe the audio
    const transcriptText = await transcribeAudio(filePath);

    // Save to MongoDB
    const transcriptDoc = new Transcript({
      filename: fileName,
      transcript: transcriptText,
    });
    await transcriptDoc.save();

    // Cleanup uploaded file
    fs.unlinkSync(filePath);

    res.json({ transcript: transcriptText });
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message || "Something went wrong");
  }
};
