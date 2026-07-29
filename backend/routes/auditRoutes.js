const express = require("express");
const router = express.Router();

const Audit = require("../models/Audit");



// =====================================
// GET ALL AUDITS
// =====================================

router.get("/", async (req, res) => {

    try {


        console.log("Fetching audits...");


        const audits = await Audit.find()
            .sort({
                createdAt:-1
            });



        console.log(
            "Audits found:",
            audits.length
        );



        res.status(200).json(audits);



    } catch(error) {


        console.log(
            "Audit fetch error:",
            error.message
        );


        res.status(500).json({

            message:error.message

        });


    }

});







// =====================================
// CREATE AUDIT
// =====================================

router.post("/", async(req,res)=>{


    try {


        console.log(
            "Incoming Audit:",
            req.body
        );



        const audit = new Audit({


            name:req.body.name,


            framework:req.body.framework,


            auditor:req.body.auditor,


            dueDate:req.body.dueDate,


            status:req.body.status || "Planned",


            progress:req.body.progress || 0


        });





        const savedAudit = await audit.save();



        res.status(201).json(savedAudit);



    } catch(error) {


        console.log(
            "Audit create error:",
            error.message
        );


        res.status(400).json({

            message:error.message

        });


    }


});









// =====================================
// UPDATE AUDIT
// =====================================

router.put("/:id", async(req,res)=>{


    try {



        const updatedAudit =

            await Audit.findByIdAndUpdate(


                req.params.id,


                req.body,


                {

                    new:true

                }


            );




        if(!updatedAudit){


            return res.status(404).json({

                message:"Audit not found"

            });


        }





        res.json(updatedAudit);





    } catch(error) {


        res.status(500).json({

            message:error.message

        });


    }


});









// =====================================
// DELETE AUDIT
// =====================================

router.delete("/:id", async(req,res)=>{


    try {


        const deletedAudit =

            await Audit.findByIdAndDelete(

                req.params.id

            );



        if(!deletedAudit){


            return res.status(404).json({

                message:"Audit not found"

            });


        }



        res.json({

            message:"Audit deleted successfully"

        });



    } catch(error) {


        res.status(500).json({

            message:error.message

        });


    }


});






module.exports = router;