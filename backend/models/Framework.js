const mongoose = require("mongoose");


const frameworkSchema = new mongoose.Schema(

    {

        name: {

            type:String,

            required:true,

            trim:true

        },


        description: {

            type:String,

            default:""

        },


        version: {

            type:String,

            default:""

        },


        totalControls: {

            type:Number,

            default:0

        },


        implementedControls: {

            type:Number,

            default:0

        },


        complianceScore: {

            type:Number,

            default:0

        },


        status: {

            type:String,

            enum:[

                "Active",

                "Inactive"

            ],

            default:"Active"

        }


    },


    {

        timestamps:true

    }

);



module.exports = mongoose.model(

    "Framework",

    frameworkSchema

);