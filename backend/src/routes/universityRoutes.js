const express = require("express");
const router = express.Router();

const {
  createUniversity,
  getUniversities,
  getUniversityById,
  updateUniversity,
  deleteUniversity,
} = require("../controllers/universityController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getUniversities);
router.get("/:id", getUniversityById);

// Admin-only routes
router.post("/", protect, adminOnly, createUniversity);
router.put("/:id", protect, adminOnly, updateUniversity);
router.delete("/:id", protect, adminOnly, deleteUniversity);

module.exports = router;
