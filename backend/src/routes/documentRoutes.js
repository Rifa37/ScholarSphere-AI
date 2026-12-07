const express = require("express");
const router = express.Router();

const {
  createDocument,
  getDocuments,
  updateDocument,
  deleteDocument,
} = require("../controllers/documentController");

const { protect } = require("../middleware/authMiddleware");

// Protected routes
router.post("/", protect, createDocument);
router.get("/application/:applicationId", protect, getDocuments);
router.put("/:id", protect, updateDocument);
router.delete("/:id", protect, deleteDocument);

module.exports = router;
