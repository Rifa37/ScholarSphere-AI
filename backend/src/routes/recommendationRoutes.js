const express = require("express");
const router = express.Router();

const {
  createRecommendation,
  getRecommendations,
  deleteRecommendation,
} = require("../controllers/recommendationController");

const { protect } = require("../middleware/authMiddleware");

// Protected routes
router.post("/", protect, createRecommendation);
router.get("/", protect, getRecommendations);
router.delete("/:id", protect, deleteRecommendation);

module.exports = router;
