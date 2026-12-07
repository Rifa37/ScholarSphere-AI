const mongoose = require("mongoose");

const recommendationSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    scholarship_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Scholarship",
      default: null,
    },

    university_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "University",
      default: null,
    },

    match_score: {
      type: Number,
      min: 0,
      max: 100,
      required: true,
    },

    explanation: {
      type: String,
      trim: true,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Recommendation = mongoose.model("Recommendation", recommendationSchema);

module.exports = Recommendation;
