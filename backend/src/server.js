const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Import Routes
const authRoutes = require("./routes/authRoutes");
const studentProfileRoutes = require("./routes/studentProfileRoutes");
const universityRoutes = require("./routes/universityRoutes");
const scholarshipRoutes = require("./routes/scholarshipRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");
const studyPlanRoutes = require("./routes/studyPlanRoutes");
const studyTaskRoutes = require("./routes/studyTaskRoutes");
const progressRoutes = require("./routes/progressRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const documentRoutes = require("./routes/documentRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", studentProfileRoutes);
app.use("/api/universities", universityRoutes);
app.use("/api/scholarships", scholarshipRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/study-plans", studyPlanRoutes);
app.use("/api/study-tasks", studyTaskRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/documents", documentRoutes);

// Health Check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ScholarSphere AI Backend is running!",
  });
});

// Handle Undefined Routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Start Server After Connecting to MongoDB
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`ScholarSphere AI server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
