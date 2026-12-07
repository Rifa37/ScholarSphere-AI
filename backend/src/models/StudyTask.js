const mongoose = require("mongoose");

const studyTaskSchema = new mongoose.Schema(
  {
    plan_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudyPlan",
      required: true,
    },

    task_title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
    },

    task_date: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

const StudyTask = mongoose.model("StudyTask", studyTaskSchema);

module.exports = StudyTask;
