const express = require("express");
const router = express.Router();

const PDFDocument = require("pdfkit");

const Audit = require("../models/Audit");
const Risk = require("../models/Risk");
const Control = require("../models/Control");
const Evidence = require("../models/Evidence");



// Generate Compliance PDF Report

router.get("/generate", async (req, res) => {

    try {


        const audits = await Audit.find();

        const risks = await Risk.find();

        const controls = await Control.find();

        const evidence = await Evidence.find();




        const completedAudits = audits.filter(

            (audit)=>

            audit.status === "Completed"

        ).length;




        const implementedControls = controls.filter(

            (control)=>

            control.status === "Implemented"

        ).length;




        const openRisks = risks.filter(

            (risk)=>

            risk.status === "Open"

        ).length;




        const complianceScore = controls.length > 0

            ?

            Math.round(

                (implementedControls / controls.length) * 100

            )

            :

            0;







        const doc = new PDFDocument();



        res.setHeader(

            "Content-Type",

            "application/pdf"

        );


        res.setHeader(

            "Content-Disposition",

            "attachment; filename=AuditMate_Compliance_Report.pdf"

        );



        doc.pipe(res);





        doc.fontSize(20)

            .text(

                "AuditMate AI Compliance Report",

                {

                    align:"center"

                }

            );



        doc.moveDown();





        doc.fontSize(14)

            .text("Audit Summary");



        doc.fontSize(12)

            .text(

                `Total Audits: ${audits.length}`

            )

            .text(

                `Completed Audits: ${completedAudits}`

            );






        doc.moveDown();



        doc.fontSize(14)

            .text("Control Summary");



        doc.fontSize(12)

            .text(

                `Total Controls: ${controls.length}`

            )

            .text(

                `Implemented Controls: ${implementedControls}`

            )

            .text(

                `Compliance Score: ${complianceScore}%`

            );






        doc.moveDown();





        doc.fontSize(14)

            .text("Risk Summary");



        doc.fontSize(12)

            .text(

                `Total Risks: ${risks.length}`

            )

            .text(

                `Open Risks: ${openRisks}`

            );






        doc.moveDown();





        doc.fontSize(14)

            .text("Evidence Summary");



        doc.fontSize(12)

            .text(

                `Total Evidence Files: ${evidence.length}`

            );







        doc.moveDown();



        doc.text(

            `Generated Date: ${new Date().toLocaleDateString()}`

        );





        doc.end();




    } catch(error) {



        console.log(

            "PDF Report Error:",

            error.message

        );


        res.status(500).json({

            message:error.message

        });



    }


});





module.exports = router;