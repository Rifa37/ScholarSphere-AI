const StudyTask = require("../models/StudyTask");
const StudyPlan = require("../models/StudyPlan");

// Create Study Task
const createStudyTask = async (req, res) => {
  try {
    const { plan_id, task_title, task_date, status } = req.body;

    const studyPlan = await StudyPlan.findOne({
      _id: plan_id,
      user_id: req.user.userId,
    });

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Study plan not found",
      });
    }

    const studyTask = await StudyTask.create({
      plan_id,
      task_title,
      task_date,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Study task created successfully",
      studyTask,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Tasks for a Study Plan
const getStudyTasks = async (req, res) => {
  try {
    const studyPlan = await StudyPlan.findOne({
      _id: req.params.planId,
      user_id: req.user.userId,
    });

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Study plan not found",
      });
    }

    const studyTasks = await StudyTask.find({
      plan_id: studyPlan._id,
    });

    res.status(200).json({
      success: true,
      count: studyTasks.length,
      studyTasks,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Study Task
const updateStudyTask = async (req, res) => {
  try {
    const allowedFields = ["task_title", "task_date", "status"];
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

    const task = await StudyTask.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Study task not found",
      });
    }

    const studyPlan = await StudyPlan.findOne({
      _id: task.plan_id,
      user_id: req.user.userId,
    });

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Study task not found",
      });
    }

    const studyTask = await StudyTask.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    res.status(200).json({
      success: true,
      message: "Study task updated successfully",
      studyTask,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Study Task
const deleteStudyTask = async (req, res) => {
  try {
    const task = await StudyTask.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Study task not found",
      });
    }

    const studyPlan = await StudyPlan.findOne({
      _id: task.plan_id,
      user_id: req.user.userId,
    });

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Study task not found",
      });
    }

    await StudyTask.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Study task deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createStudyTask,
  getStudyTasks,
  updateStudyTask,
  deleteStudyTask,
};
