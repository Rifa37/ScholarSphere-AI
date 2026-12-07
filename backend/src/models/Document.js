const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    application_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: true,
    },

    document_name: {
      type: String,
      required: [true, "Document name is required"],
      trim: true,
    },

    document_status: {
      type: String,
      enum: ["not-uploaded", "uploaded", "verified", "rejected"],
      default: "not-uploaded",
    },
  },
  {
    timestamps: true,
  },
);

const Document = mongoose.model("Document", documentSchema);

module.exports = Document;
