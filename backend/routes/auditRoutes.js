const express = require("express");
const router = express.Router();

const Audit = require("../models/Audit");


// GET ALL AUDITS
router.get("/", async (req, res) => {

  try {

    const audits = await Audit.find();

    res.json(audits);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// CREATE AUDIT
router.post("/", async (req, res) => {

  try {

    const audit = new Audit(req.body);

    const savedAudit = await audit.save();

    res.status(201).json(savedAudit);

  } catch (error) {

    res.status(400).json({
      message: error.message
    });

  }

});


module.exports = router;