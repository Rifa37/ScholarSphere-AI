const express = require("express");
const router = express.Router();

const {
  createStudyPlan,
  getStudyPlans,
  updateStudyPlan,
  deleteStudyPlan,
} = require("../controllers/studyPlanController");

const { protect } = require("../middleware/authMiddleware");

// Protected routes
router.post("/", protect, createStudyPlan);
router.get("/", protect, getStudyPlans);
router.put("/:id", protect, updateStudyPlan);
router.delete("/:id", protect, deleteStudyPlan);

module.exports = router;
