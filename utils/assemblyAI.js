const fs = require('fs');
const axios = require('axios');

async function transcribeAudio(filePath) {
  // 1️⃣ Read audio file
  const audioData = fs.readFileSync(filePath);

  // 2️⃣ Upload to AssemblyAI
  const uploadRes = await axios.post(
    'https://api.assemblyai.com/v2/upload',
    audioData,
    { headers: { authorization: process.env.ASSEMBLYAI_KEY, 'Content-Type': 'application/octet-stream' } }
  );

  const audioUrl = uploadRes.data.upload_url;

  // 3️⃣ Request transcription
  const transcriptRes = await axios.post(
    'https://api.assemblyai.com/v2/transcript',
    { audio_url: audioUrl },
    { headers: { authorization: process.env.ASSEMBLYAI_KEY } }
  );

  const transcriptId = transcriptRes.data.id;

  // 4️⃣ Poll until transcription completes
  let transcriptText = '';
  let status = '';
  while (status !== 'completed') {
    const check = await axios.get(`https://api.assemblyai.com/v2/transcript/${transcriptId}`, {
      headers: { authorization: process.env.ASSEMBLYAI_KEY }
    });
    status = check.data.status;
    if (status === 'completed') transcriptText = check.data.text;
    else if (status === 'failed') throw new Error('Transcription failed');
    await new Promise(r => setTimeout(r, 3000)); // wait 3 seconds
  }

  return transcriptText;
}

module.exports = { transcribeAudio };
