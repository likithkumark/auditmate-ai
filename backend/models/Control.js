const mongoose = require("mongoose");



const controlSchema = new mongoose.Schema(

{

    controlId: {

        type:String,

        required:true,

        unique:true,

        trim:true

    },



    // Link to Framework

    frameworkId: {

        type:mongoose.Schema.Types.ObjectId,

        ref:"Framework",

        default:null

    },



    framework: {

        type:String,

        enum:[

            "ISO 27001",

            "SOC 2",

            "NIST",

            "PCI DSS",

            "HIPAA",

            "Other"

        ],

        default:"ISO 27001"

    },



    controlName: {

        type:String,

        required:true,

        trim:true

    },



    description: {

        type:String,

        default:""

    },



    requirement: {

        type:String,

        required:true

    },



    category: {

        type:String,

        default:"General"

    },



    owner: {

        type:String,

        default:"Admin"

    },



    status: {

        type:String,

        enum:[

            "Not Started",

            "In Progress",

            "Implemented",

            "Failed"

        ],

        default:"Not Started"

    },



    riskLevel: {

        type:String,

        enum:[

            "Low",

            "Medium",

            "High",

            "Critical"

        ],

        default:"Medium"

    },



    complianceScore: {

        type:Number,

        default:0

    },



    evidenceLinked:[

        {

            type:mongoose.Schema.Types.ObjectId,

            ref:"Evidence"

        }

    ],



    notes: {

        type:String,

        default:""

    }



},


{

    timestamps:true

}



);



module.exports = mongoose.model(

    "Control",

    controlSchema

);