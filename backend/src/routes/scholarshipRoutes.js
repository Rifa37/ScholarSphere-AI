const express = require("express");
const router = express.Router();

const {
  createScholarship,
  getScholarships,
  getScholarshipById,
  updateScholarship,
  deleteScholarship,
} = require("../controllers/scholarshipController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getScholarships);
router.get("/:id", getScholarshipById);

// Admin-only routes
router.post("/", protect, adminOnly, createScholarship);
router.put("/:id", protect, adminOnly, updateScholarship);
router.delete("/:id", protect, adminOnly, deleteScholarship);

module.exports = router;
