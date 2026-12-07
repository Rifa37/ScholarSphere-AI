const Scholarship = require("../models/Scholarship");
const University = require("../models/University");

// Create Scholarship
const createScholarship = async (req, res) => {
  try {
    const { university_id, name, eligibility, deadline, source_url } = req.body;

    if (university_id) {
      const university = await University.findById(university_id);

      if (!university) {
        return res.status(404).json({
          success: false,
          message: "University not found",
        });
      }
    }

    const scholarship = await Scholarship.create({
      university_id: university_id || null,
      name,
      eligibility,
      deadline,
      source_url,
    });

    res.status(201).json({
      success: true,
      message: "Scholarship created successfully",
      scholarship,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Scholarships
const getScholarships = async (req, res) => {
  try {
    const scholarships = await Scholarship.find().populate(
      "university_id",
      "name country",
    );

    res.status(200).json({
      success: true,
      count: scholarships.length,
      scholarships,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve scholarships",
    });
  }
};

// Get Single Scholarship
const getScholarshipById = async (req, res) => {
  try {
    const scholarship = await Scholarship.findById(req.params.id).populate(
      "university_id",
      "name country",
    );

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found",
      });
    }

    res.status(200).json({
      success: true,
      scholarship,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid scholarship ID",
    });
  }
};

// Update Scholarship
const updateScholarship = async (req, res) => {
  try {
    const allowedFields = [
      "university_id",
      "name",
      "eligibility",
      "deadline",
      "source_url",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (updates.university_id) {
      const university = await University.findById(updates.university_id);

      if (!university) {
        return res.status(404).json({
          success: false,
          message: "University not found",
        });
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid scholarship fields provided",
      });
    }

    const scholarship = await Scholarship.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Scholarship updated successfully",
      scholarship,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Scholarship
const deleteScholarship = async (req, res) => {
  try {
    const scholarship = await Scholarship.findByIdAndDelete(req.params.id);

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Scholarship deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid scholarship ID",
    });
  }
};

module.exports = {
  createScholarship,
  getScholarships,
  getScholarshipById,
  updateScholarship,
  deleteScholarship,
};
