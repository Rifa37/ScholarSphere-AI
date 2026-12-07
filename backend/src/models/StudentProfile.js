const mongoose = require("mongoose");

const studentProfileSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    CGPA: {
      type: Number,
      min: 0,
      max: 4,
    },

    degree_level: {
      type: String,
      trim: true,
    },

    budget: {
      type: Number,
      min: 0,
    },

    preferred_country: {
      type: String,
      trim: true,
    },

    interests: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

const StudentProfile = mongoose.model("StudentProfile", studentProfileSchema);

module.exports = StudentProfile;
