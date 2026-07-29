const express = require("express");
const router = express.Router();

const Evidence = require("../models/Evidence");



// GET ALL EVIDENCE

router.get("/", async (req, res) => {

    try {


        const evidence = await Evidence.find()

            .populate(
                "controlId",
                "controlId controlName framework"
            )

            .populate(
                "auditId",
                "name"
            )

            .sort({
                createdAt:-1
            });



        res.json(evidence);



    } catch(error) {


        console.log(
            "Evidence fetch error:",
            error.message
        );


        res.status(500).json({

            message:error.message

        });


    }

});






// CREATE EVIDENCE

router.post("/", async(req,res)=>{


    try {


        const newEvidence = new Evidence({

            auditId:req.body.auditId || null,

            controlId:req.body.controlId || null,

            fileName:req.body.fileName,

            fileType:req.body.fileType || "Unknown",

            uploadedBy:req.body.uploadedBy || "Admin",

            category:req.body.category || "Uploaded",

            status:req.body.status || "Pending"

        });



        const savedEvidence =
            await newEvidence.save();



        res.status(201).json(
            savedEvidence
        );



    } catch(error) {


        console.log(
            "Evidence save error:",
            error.message
        );


        res.status(400).json({

            message:error.message

        });


    }


});







// UPDATE STATUS (VERIFY / REJECT)

router.put("/:id", async(req,res)=>{


    try {


        const updatedEvidence =

            await Evidence.findByIdAndUpdate(

                req.params.id,

                {
                    status:req.body.status
                },

                {
                    new:true
                }

            );



        res.json(updatedEvidence);



    } catch(error) {


        res.status(500).json({

            message:error.message

        });


    }


});







// DELETE EVIDENCE

router.delete("/:id", async(req,res)=>{


    try {


        await Evidence.findByIdAndDelete(

            req.params.id

        );



        res.json({

            message:"Evidence deleted successfully"

        });



    } catch(error) {


        res.status(500).json({

            message:error.message

        });


    }


});






module.exports = router;