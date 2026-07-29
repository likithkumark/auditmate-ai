const express = require("express");
const router = express.Router();

const Framework = require("../models/Framework");




// =====================================
// GET ALL FRAMEWORKS
// =====================================

router.get("/", async (req, res) => {


    try {


        const frameworks = await Framework.find()

            .sort({

                createdAt:-1

            });



        res.status(200).json(frameworks);



    } catch(error) {


        console.log(
            "Framework fetch error:",
            error.message
        );


        res.status(500).json({

            message:error.message

        });


    }


});








// =====================================
// GET SINGLE FRAMEWORK
// =====================================

router.get("/:id", async(req,res)=>{


    try{


        const framework = await Framework.findById(

            req.params.id

        );



        if(!framework){


            return res.status(404).json({

                message:"Framework not found"

            });


        }



        res.json(framework);



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});









// =====================================
// CREATE FRAMEWORK
// =====================================

router.post("/", async(req,res)=>{


    try{


        const {


            name,

            description,

            version,

            totalControls,

            implementedControls,

            status


        } = req.body;





        if(!name){


            return res.status(400).json({

                message:"Framework name is required"

            });


        }





        const total = Number(totalControls) || 0;


        const implemented = Number(implementedControls) || 0;





        const complianceScore = total > 0

            ?

            Math.round(

                (implemented / total) * 100

            )

            :

            0;








        const framework = new Framework({



            name,


            description:description || "",


            version:version || "",


            totalControls:total,


            implementedControls:implemented,


            complianceScore,


            status:status || "Active"



        });






        const savedFramework = await framework.save();




        res.status(201).json(savedFramework);





    }catch(error){


        console.log(

            "Framework save error:",

            error.message

        );



        res.status(400).json({

            message:error.message

        });


    }


});









// =====================================
// UPDATE FRAMEWORK
// =====================================

router.put("/:id", async(req,res)=>{


    try{


        const framework = await Framework.findById(

            req.params.id

        );




        if(!framework){


            return res.status(404).json({

                message:"Framework not found"

            });


        }





        const total =

            Number(

                req.body.totalControls

                ??

                framework.totalControls

            );





        const implemented =

            Number(

                req.body.implementedControls

                ??

                framework.implementedControls

            );






        const complianceScore = total > 0

            ?

            Math.round(

                (implemented / total) * 100

            )

            :

            0;







        const updatedFramework =

            await Framework.findByIdAndUpdate(



                req.params.id,



                {

                    ...req.body,

                    complianceScore

                },



                {

                    new:true

                }


            );






        res.json(updatedFramework);





    }catch(error){



        console.log(

            "Framework update error:",

            error.message

        );



        res.status(500).json({

            message:error.message

        });



    }


});











// =====================================
// DELETE FRAMEWORK
// =====================================

router.delete("/:id", async(req,res)=>{


    try{


        const framework = await Framework.findById(

            req.params.id

        );




        if(!framework){


            return res.status(404).json({

                message:"Framework not found"

            });


        }






        await Framework.findByIdAndDelete(

            req.params.id

        );





        res.json({

            message:"Framework deleted successfully"

        });






    }catch(error){



        console.log(

            "Framework delete error:",

            error.message

        );



        res.status(500).json({

            message:error.message

        });



    }


});







module.exports = router;