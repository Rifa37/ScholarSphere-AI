const Application = require("../models/Application");
const University = require("../models/University");
const Scholarship = require("../models/Scholarship");

// Create Application
const createApplication = async (req, res) => {
  try {
    const { university_id, scholarship_id, status, deadline } = req.body;

    if (!university_id) {
      return res.status(400).json({
        success: false,
        message: "University ID is required",
      });
    }

    const university = await University.findById(university_id);

    if (!university) {
      return res.status(404).json({
        success: false,
        message: "University not found",
      });
    }

    if (scholarship_id) {
      const scholarship = await Scholarship.findById(scholarship_id);

      if (!scholarship) {
        return res.status(404).json({
          success: false,
          message: "Scholarship not found",
        });
      }
    }

    const application = await Application.create({
      user_id: req.user.userId,
      university_id,
      scholarship_id: scholarship_id || null,
      status,
      deadline,
    });

    res.status(201).json({
      success: true,
      message: "Application created successfully",
      application,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Current Student's Applications
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user_id: req.user.userId,
    })
      .populate("university_id", "name country")
      .populate("scholarship_id", "name deadline");

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Application
const getApplicationById = async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user_id: req.user.userId,
    })
      .populate("university_id", "name country")
      .populate("scholarship_id", "name deadline");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      application,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Application
const updateApplication = async (req, res) => {
  try {
    const allowedFields = [
      "university_id",
      "scholarship_id",
      "status",
      "deadline",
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
        message: "No valid fields provided for update",
      });
    }

    if (updates.university_id) {
      const university = await University.findById(updates.university_id);

      if (!university) {
        return res.status(404).json({
          success: false,
          message: "University not found",
        });
      }
    }

    if (updates.scholarship_id) {
      const scholarship = await Scholarship.findById(updates.scholarship_id);

      if (!scholarship) {
        return res.status(404).json({
          success: false,
          message: "Scholarship not found",
        });
      }
    }

    const application = await Application.findOneAndUpdate(
      {
        _id: req.params.id,
        user_id: req.user.userId,
      },
      updates,
      {
        returnDocument: "after",
        runValidators: true,
      },
    )
      .populate("university_id", "name country")
      .populate("scholarship_id", "name deadline");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application updated successfully",
      application,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Application
const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      user_id: req.user.userId,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
};
