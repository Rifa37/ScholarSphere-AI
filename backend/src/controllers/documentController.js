const Document = require("../models/Document");
const Application = require("../models/Application");

// Create Document
const createDocument = async (req, res) => {
  try {
    const { application_id, document_name, document_status } = req.body;

    const application = await Application.findOne({
      _id: application_id,
      user_id: req.user.userId,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    const document = await Document.create({
      application_id,
      document_name,
      document_status,
    });

    res.status(201).json({
      success: true,
      message: "Document created successfully",
      document,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Documents for an Application
const getDocuments = async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.applicationId,
      user_id: req.user.userId,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    const documents = await Document.find({
      application_id: application._id,
    });

    res.status(200).json({
      success: true,
      count: documents.length,
      documents,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Document
const updateDocument = async (req, res) => {
  try {
    const allowedFields = ["document_name", "document_status"];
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

    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    const application = await Application.findOne({
      _id: document.application_id,
      user_id: req.user.userId,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    const updatedDocument = await Document.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    res.status(200).json({
      success: true,
      message: "Document updated successfully",
      document: updatedDocument,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Document
const deleteDocument = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    const application = await Application.findOne({
      _id: document.application_id,
      user_id: req.user.userId,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    await Document.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Document deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createDocument,
  getDocuments,
  updateDocument,
  deleteDocument,
};
