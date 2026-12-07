const express = require("express");
const router = express.Router();

const {
  createProgress,
  getProgress,
  updateProgress,
  deleteProgress,
} = require("../controllers/progressController");

const { protect } = require("../middleware/authMiddleware");

// Protected routes
router.post("/", protect, createProgress);
router.get("/task/:taskId", protect, getProgress);
router.put("/:id", protect, updateProgress);
router.delete("/:id", protect, deleteProgress);

module.exports = router;
