const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const transcriptRoutes = require("./routes/transcriptRoutes");
const connectDB = require("./utils/db");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use("/transcripts", transcriptRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
