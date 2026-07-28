const mongoose = require("mongoose");


const riskSchema = new mongoose.Schema(
  {

    riskName: {
      type: String,
      required: true,
      trim: true,
    },


    description: {
      type: String,
      required: true,
    },


    category: {
      type: String,
      required: true,
      default: "General",
    },


    impact: {
      type: String,
      enum: [
        "Low",
        "Medium",
        "High",
        "Critical"
      ],
      default: "Medium",
    },


    likelihood: {
      type: String,
      enum: [
        "Rare",
        "Possible",
        "Likely",
        "Almost Certain"
      ],
      default: "Possible",
    },


    riskScore: {
      type: Number,
      default: 0,
    },


    owner: {
      type: String,
      required: true,
      default: "Admin",
    },


    status: {
      type: String,
      enum: [
        "Open",
        "In Progress",
        "Mitigated",
        "Closed"
      ],
      default: "Open",
    },


    mitigationPlan: {
      type: String,
      default: "",
    }

  },

  {
    timestamps: true,
  }

);


module.exports = mongoose.model(
  "Risk",
  riskSchema
);