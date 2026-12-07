const express = require("express");
const router = express.Router();

const {
  createStudyTask,
  getStudyTasks,
  updateStudyTask,
  deleteStudyTask,
} = require("../controllers/studyTaskController");

const { protect } = require("../middleware/authMiddleware");

// Protected routes
router.post("/", protect, createStudyTask);
router.get("/plan/:planId", protect, getStudyTasks);
router.put("/:id", protect, updateStudyTask);
router.delete("/:id", protect, deleteStudyTask);

module.exports = router;
