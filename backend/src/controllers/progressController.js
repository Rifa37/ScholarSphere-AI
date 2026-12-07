const Progress = require("../models/Progress");
const StudyTask = require("../models/StudyTask");
const StudyPlan = require("../models/StudyPlan");

// Create Progress
const createProgress = async (req, res) => {
  try {
    const { task_id, progress_note, progress_date } = req.body;

    const task = await StudyTask.findById(task_id);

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

    const progress = await Progress.create({
      task_id,
      progress_note,
      progress_date,
    });

    res.status(201).json({
      success: true,
      message: "Progress recorded successfully",
      progress,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Progress for a Study Task
const getProgress = async (req, res) => {
  try {
    const task = await StudyTask.findById(req.params.taskId);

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

    const progressRecords = await Progress.find({
      task_id: task._id,
    });

    res.status(200).json({
      success: true,
      count: progressRecords.length,
      progress: progressRecords,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Progress
const updateProgress = async (req, res) => {
  try {
    const allowedFields = ["progress_note", "progress_date"];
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

    const record = await Progress.findById(req.params.id);

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Progress record not found",
      });
    }

    const task = await StudyTask.findById(record.task_id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Progress record not found",
      });
    }

    const studyPlan = await StudyPlan.findOne({
      _id: task.plan_id,
      user_id: req.user.userId,
    });

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Progress record not found",
      });
    }

    const progress = await Progress.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: "after",
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Progress updated successfully",
      progress,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Progress
const deleteProgress = async (req, res) => {
  try {
    const record = await Progress.findById(req.params.id);

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Progress record not found",
      });
    }

    const task = await StudyTask.findById(record.task_id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Progress record not found",
      });
    }

    const studyPlan = await StudyPlan.findOne({
      _id: task.plan_id,
      user_id: req.user.userId,
    });

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Progress record not found",
      });
    }

    await Progress.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Progress deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createProgress,
  getProgress,
  updateProgress,
  deleteProgress,
};
