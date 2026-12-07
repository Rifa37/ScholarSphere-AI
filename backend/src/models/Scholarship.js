const mongoose = require("mongoose");

const scholarshipSchema = new mongoose.Schema(
  {
    university_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "University",
      default: null,
    },

    name: {
      type: String,
      required: [true, "Scholarship name is required"],
      trim: true,
    },

    eligibility: {
      type: String,
      trim: true,
    },

    deadline: {
      type: Date,
    },

    source_url: {
      type: String,
      trim: true,
    },

    last_updated: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

const Scholarship = mongoose.model("Scholarship", scholarshipSchema);

module.exports = Scholarship;
