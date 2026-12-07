const mongoose = require("mongoose");

const studyPlanSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    exam_type: {
      type: String,
      required: true,
      trim: true,
    },

    current_level: {
      type: String,
      trim: true,
    },

    target_score: {
      type: Number,
      min: 0,
    },

    start_date: {
      type: Date,
      required: true,
    },

    end_date: {
      type: Date,
      required: true,
      validate: {
        validator: function (value) {
          return value >= this.start_date;
        },
        message: "End date must be on or after the start date",
      },
    },
  },
  {
    timestamps: true,
  },
);

const StudyPlan = mongoose.model("StudyPlan", studyPlanSchema);

module.exports = StudyPlan;
