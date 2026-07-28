const express = require("express");
const router = express.Router();

const Risk = require("../models/Risk");



// GET ALL RISKS
router.get("/", async (req, res) => {

    try {

        const risks = await Risk.find()
            .sort({ createdAt: -1 });


        res.status(200).json(risks);


    } catch (error) {

        console.log("Fetch Risk Error:", error.message);


        res.status(500).json({

            message: error.message

        });

    }

});







// CREATE RISK
router.post("/", async (req, res) => {


    try {


        console.log("Incoming Risk Data:");
        console.log(req.body);



        const {

            riskName,
            description,
            category,
            impact,
            likelihood,
            riskScore,
            owner,
            status,
            mitigationPlan

        } = req.body;




        // Validation

        if (!riskName) {

            return res.status(400).json({

                message: "Risk name is required"

            });

        }



        if (!description) {

            return res.status(400).json({

                message: "Description is required"

            });

        }




        if (!owner) {

            return res.status(400).json({

                message: "Owner is required"

            });

        }





        const risk = new Risk({

            riskName,

            description,

            category:
            category || "General",


            impact:
            impact || "Medium",


            likelihood:
            likelihood || "Possible",


            riskScore:
            Number(riskScore) || 0,


            owner,


            status:
            status || "Open",


            mitigationPlan:
            mitigationPlan || ""

        });





        const savedRisk = await risk.save();



        console.log(
            "Risk Saved:",
            savedRisk
        );



        res.status(201).json(savedRisk);




    } catch(error) {


        console.log(
            "Risk Save Error:",
            error.message
        );



        res.status(400).json({

            message: error.message

        });


    }


});








// UPDATE RISK
router.put("/:id", async (req, res) => {


    try {


        const updatedRisk =
            await Risk.findByIdAndUpdate(

                req.params.id,

                req.body,

                {
                    new:true
                }

            );



        res.status(200).json(updatedRisk);



    } catch(error) {


        res.status(400).json({

            message:error.message

        });


    }


});









// DELETE RISK
router.delete("/:id", async (req,res)=>{


    try {


        await Risk.findByIdAndDelete(
            req.params.id
        );



        res.status(200).json({

            message:
            "Risk deleted successfully"

        });



    } catch(error) {


        res.status(500).json({

            message:error.message

        });


    }


});






module.exports = router;