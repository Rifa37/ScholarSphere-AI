const StudentProfile = require("../models/StudentProfile");

// Create Student Profile
const createProfile = async (req, res) => {
  try {
    const existingProfile = await StudentProfile.findOne({
      user_id: req.user.userId,
    });

    if (existingProfile) {
      return res.status(409).json({
        success: false,
        message: "Student profile already exists",
      });
    }

    const { CGPA, degree_level, budget, preferred_country, interests } =
      req.body;

    const profile = await StudentProfile.create({
      user_id: req.user.userId,
      CGPA,
      degree_level,
      budget,
      preferred_country,
      interests,
    });

    res.status(201).json({
      success: true,
      message: "Student profile created successfully",
      profile,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Student Profile
const getProfile = async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({
      user_id: req.user.userId,
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found",
      });
    }

    res.status(200).json({
      success: true,
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve student profile",
    });
  }
};

// Update Student Profile
const updateProfile = async (req, res) => {
  try {
    const allowedFields = [
      "CGPA",
      "degree_level",
      "budget",
      "preferred_country",
      "interests",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid profile fields provided",
      });
    }

    const profile = await StudentProfile.findOneAndUpdate(
      { user_id: req.user.userId },
      updates,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student profile updated successfully",
      profile,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Student Profile
const deleteProfile = async (req, res) => {
  try {
    const profile = await StudentProfile.findOneAndDelete({
      user_id: req.user.userId,
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student profile deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete student profile",
    });
  }
};

module.exports = {
  createProfile,
  getProfile,
  updateProfile,
  deleteProfile,
};
