const mongoose = require("mongoose");

const auditSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    framework: {
      type: String,
      required: true,
    },

    auditor: {
      type: String,
      required: true,
    },

    dueDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Planned",
        "In Progress",
        "Completed"
      ],
      default: "Planned",
    },

    progress: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Audit", auditSchema);