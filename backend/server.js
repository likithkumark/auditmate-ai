const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");


// Routes

const auditRoutes = require("./routes/auditRoutes");
const evidenceRoutes = require("./routes/evidenceRoutes");
const riskRoutes = require("./routes/riskRoutes");
const controlRoutes = require("./routes/controlRoutes");
const reportRoutes = require("./routes/reportRoutes");
const frameworkRoutes = require("./routes/frameworkRoutes");



const app = express();



// Connect MongoDB

connectDB();



// Middleware

app.use(cors());

app.use(express.json());





// API Routes


app.use(
    "/api/audits",
    auditRoutes
);


app.use(
    "/api/evidence",
    evidenceRoutes
);


app.use(
    "/api/risks",
    riskRoutes
);


app.use(
    "/api/controls",
    controlRoutes
);


app.use(
    "/api/reports",
    reportRoutes
);


app.use(
    "/api/frameworks",
    frameworkRoutes
);





// Test Route

app.get("/", (req,res)=>{


    res.json({

        success:true,

        message:
        "AuditMate AI Backend Running"

    });


});






// Server


const PORT =

process.env.PORT || 5000;




app.listen(PORT,()=>{


    console.log(
        `🚀 Server running on port ${PORT}`
    );


});