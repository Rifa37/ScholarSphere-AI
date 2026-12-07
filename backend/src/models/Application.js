const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    university_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "University",
      required: true,
    },

    scholarship_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Scholarship",
      default: null,
    },

    status: {
      type: String,
      enum: ["not-started", "in-progress", "submitted", "accepted", "rejected"],
      default: "not-started",
    },

    deadline: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

const Application = mongoose.model("Application", applicationSchema);

module.exports = Application;
