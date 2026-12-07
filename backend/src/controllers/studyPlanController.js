const StudyPlan = require("../models/StudyPlan");

// Create Study Plan
const createStudyPlan = async (req, res) => {
  try {
    const { exam_type, current_level, target_score, start_date, end_date } =
      req.body;

    const studyPlan = await StudyPlan.create({
      user_id: req.user.userId,
      exam_type,
      current_level,
      target_score,
      start_date,
      end_date,
    });

    res.status(201).json({
      success: true,
      message: "Study plan created successfully",
      studyPlan,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Current Student's Study Plans
const getStudyPlans = async (req, res) => {
  try {
    const studyPlans = await StudyPlan.find({
      user_id: req.user.userId,
    });

    res.status(200).json({
      success: true,
      count: studyPlans.length,
      studyPlans,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Study Plan
const updateStudyPlan = async (req, res) => {
  try {
    const allowedFields = [
      "exam_type",
      "current_level",
      "target_score",
      "start_date",
      "end_date",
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
        message: "No valid fields provided for update",
      });
    }

    const studyPlan = await StudyPlan.findOneAndUpdate(
      {
        _id: req.params.id,
        user_id: req.user.userId,
      },
      updates,
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Study plan not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Study plan updated successfully",
      studyPlan,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Study Plan
const deleteStudyPlan = async (req, res) => {
  try {
    const studyPlan = await StudyPlan.findOneAndDelete({
      _id: req.params.id,
      user_id: req.user.userId,
    });

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Study plan not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Study plan deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createStudyPlan,
  getStudyPlans,
  updateStudyPlan,
  deleteStudyPlan,
};
