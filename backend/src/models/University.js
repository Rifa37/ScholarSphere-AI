const mongoose = require("mongoose");

const universitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "University name is required"],
      trim: true,
    },

    country: {
      type: String,
      required: [true, "Country is required"],
      trim: true,
    },

    degree_level: {
      type: String,
      trim: true,
    },

    website: {
      type: String,
      trim: true,
    },

    source_url: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

const University = mongoose.model("University", universitySchema);

module.exports = University;
