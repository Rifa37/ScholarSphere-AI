const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
  {
    task_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudyTask",
      required: true,
    },

    progress_note: {
      type: String,
      trim: true,
    },

    progress_date: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

const Progress = mongoose.model("Progress", progressSchema);

module.exports = Progress;
