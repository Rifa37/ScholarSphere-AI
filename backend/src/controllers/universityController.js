const University = require("../models/University");

// Create University
const createUniversity = async (req, res) => {
  try {
    const { name, country, degree_level, website, source_url } = req.body;

    const university = await University.create({
      name,
      country,
      degree_level,
      website,
      source_url,
    });

    res.status(201).json({
      success: true,
      message: "University created successfully",
      university,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Universities
const getUniversities = async (req, res) => {
  try {
    const universities = await University.find();

    res.status(200).json({
      success: true,
      count: universities.length,
      universities,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve universities",
    });
  }
};

// Get Single University
const getUniversityById = async (req, res) => {
  try {
    const university = await University.findById(req.params.id);

    if (!university) {
      return res.status(404).json({
        success: false,
        message: "University not found",
      });
    }

    res.status(200).json({
      success: true,
      university,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid university ID",
    });
  }
};

// Update University
const updateUniversity = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "country",
      "degree_level",
      "website",
      "source_url",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid university fields provided",
      });
    }

    const university = await University.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!university) {
      return res.status(404).json({
        success: false,
        message: "University not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "University updated successfully",
      university,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete University
const deleteUniversity = async (req, res) => {
  try {
    const university = await University.findByIdAndDelete(req.params.id);

    if (!university) {
      return res.status(404).json({
        success: false,
        message: "University not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "University deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid university ID",
    });
  }
};

module.exports = {
  createUniversity,
  getUniversities,
  getUniversityById,
  updateUniversity,
  deleteUniversity,
};
