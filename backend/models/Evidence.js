const mongoose = require("mongoose");


const evidenceSchema = new mongoose.Schema(

  {

    auditId: {

      type: mongoose.Schema.Types.ObjectId,

      ref: "Audit",

      required: false,

      default: null,

    },



    controlId: {

      type: mongoose.Schema.Types.ObjectId,

      ref: "Control",

      required: false,

      default: null,

    },



    fileName: {

      type: String,

      required: true,

      trim: true,

    },



    fileType: {

      type: String,

      required: true,

      default: "Unknown",

    },



    uploadedBy: {

      type: String,

      required: true,

      default: "Admin",

    },



    category: {

      type: String,

      required: true,

      default: "Uploaded",

    },



    status: {

      type: String,

      enum: [

        "Pending",

        "Verified",

        "Rejected"

      ],

      default: "Pending",

    },



    uploadedDate: {

      type: Date,

      default: Date.now,

    }


  },


  {

    timestamps:true,

  }


);



module.exports = mongoose.model(

  "Evidence",

  evidenceSchema

);