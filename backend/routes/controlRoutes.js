const express = require("express");
const router = express.Router();

const Control = require("../models/Control");




// ======================================
// GET ALL CONTROLS
// ======================================

router.get("/", async (req, res) => {


    try {



        const controls = await Control.find()

            .populate(

                "frameworkId",

                "name version"

            )

            .populate(

                "evidenceLinked"

            )

            .sort({

                createdAt:-1

            });





        res.status(200).json(

            controls

        );





    } catch(error) {



        console.log(

            "Control fetch error:",

            error.message

        );



        res.status(500).json({

            message:error.message

        });



    }


});









// ======================================
// GET CONTROLS BY FRAMEWORK
// ======================================

router.get("/framework/:id", async(req,res)=>{


    try{


        const controls = await Control.find({

            frameworkId:req.params.id

        })

        .populate(

            "frameworkId",

            "name version"

        );





        res.json(

            controls

        );




    }catch(error){



        res.status(500).json({

            message:error.message

        });



    }


});









// ======================================
// CREATE CONTROL
// ======================================

router.post("/", async(req,res)=>{


    try {



        console.log(

            "Incoming Control Data:",

            req.body

        );





        const status = req.body.status || "Not Started";



        let complianceScore = 0;



        if(status === "Implemented"){


            complianceScore = 100;


        }

        else if(status === "In Progress"){


            complianceScore = 50;


        }






        const control = new Control({


            controlId:req.body.controlId,


            frameworkId:req.body.frameworkId || null,


            framework:req.body.framework || "ISO 27001",


            controlName:req.body.controlName,


            description:req.body.description || "",


            requirement:req.body.requirement,


            category:req.body.category || "General",


            owner:req.body.owner || "Admin",


            status,


            riskLevel:req.body.riskLevel || "Medium",


            complianceScore,


            evidenceLinked:req.body.evidenceLinked || [],


            notes:req.body.notes || ""


        });







        const savedControl = await control.save();





        res.status(201).json(

            savedControl

        );






    } catch(error) {



        console.log(

            "Control save error:",

            error.message

        );



        res.status(400).json({

            message:error.message

        });



    }


});









// ======================================
// UPDATE CONTROL
// ======================================

router.put("/:id", async(req,res)=>{


    try {



        const existingControl = await Control.findById(

            req.params.id

        );




        if(!existingControl){


            return res.status(404).json({

                message:"Control not found"

            });


        }






        let complianceScore =

            existingControl.complianceScore;






        if(req.body.status){



            if(req.body.status === "Implemented"){


                complianceScore = 100;


            }

            else if(req.body.status === "In Progress"){


                complianceScore = 50;


            }

            else{


                complianceScore = 0;


            }


        }







        const updatedControl =

            await Control.findByIdAndUpdate(



                req.params.id,



                {

                    ...req.body,

                    complianceScore

                },



                {

                    new:true

                }


            );







        res.status(200).json(

            updatedControl

        );






    } catch(error) {



        console.log(

            "Control update error:",

            error.message

        );



        res.status(400).json({

            message:error.message

        });



    }


});









// ======================================
// DELETE CONTROL
// ======================================

router.delete("/:id", async(req,res)=>{


    try {



        const deletedControl =

            await Control.findByIdAndDelete(


                req.params.id

            );






        if(!deletedControl){


            return res.status(404).json({

                message:"Control not found"

            });


        }






        res.status(200).json({


            message:

            "Control deleted successfully"



        });






    } catch(error) {



        console.log(

            "Control delete error:",

            error.message

        );



        res.status(500).json({

            message:error.message

        });



    }


});







module.exports = router;