const Recommendation = require("../models/Recommendation");
const User = require("../models/User");
const Scholarship = require("../models/Scholarship");
const University = require("../models/University");

// Create Recommendation
const createRecommendation = async (req, res) => {
  try {
    const { scholarship_id, university_id, match_score, explanation } =
      req.body;

    if (match_score === undefined || !explanation) {
      return res.status(400).json({
        success: false,
        message: "Match score and explanation are required",
      });
    }

    if (scholarship_id && university_id) {
      return res.status(400).json({
        success: false,
        message:
          "A recommendation must be for a scholarship or university, not both",
      });
    }

    if (!scholarship_id && !university_id) {
      return res.status(400).json({
        success: false,
        message: "Scholarship ID or University ID is required",
      });
    }

    if (scholarship_id) {
      const scholarship = await Scholarship.findById(scholarship_id);

      if (!scholarship) {
        return res.status(404).json({
          success: false,
          message: "Scholarship not found",
        });
      }
    }

    if (university_id) {
      const university = await University.findById(university_id);

      if (!university) {
        return res.status(404).json({
          success: false,
          message: "University not found",
        });
      }
    }

    const recommendation = await Recommendation.create({
      user_id: req.user.userId,
      scholarship_id: scholarship_id || null,
      university_id: university_id || null,
      match_score,
      explanation,
    });

    res.status(201).json({
      success: true,
      message: "Recommendation created successfully",
      recommendation,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Current Student's Recommendations
const getRecommendations = async (req, res) => {
  try {
    const recommendations = await Recommendation.find({
      user_id: req.user.userId,
    })
      .populate("scholarship_id")
      .populate("university_id");

    res.status(200).json({
      success: true,
      count: recommendations.length,
      recommendations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Recommendation
const deleteRecommendation = async (req, res) => {
  try {
    const recommendation = await Recommendation.findOneAndDelete({
      _id: req.params.id,
      user_id: req.user.userId,
    });

    if (!recommendation) {
      return res.status(404).json({
        success: false,
        message: "Recommendation not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Recommendation deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createRecommendation,
  getRecommendations,
  deleteRecommendation,
};
