const express = require("express");
const router = express.Router();
const { createRFQ, getAllRFQs, getRFQById } = require("../models/rfqModel");

router.post("/create", (req, res) => {
  const {
    name,
    startTime,
    closeTime,
    forcedCloseTime,
    triggerWindow,
    extensionDuration
  } = req.body;

  if (new Date(forcedCloseTime) <= new Date(closeTime)) {
    return res.status(400).json({
      error: "Forced Close Time must be greater than Close Time"
    });
  }

  const rfq = createRFQ(req.body);
  res.json(rfq);
});

router.get("/", (req, res) => {
  res.json(getAllRFQs());
});

router.get("/:id", (req, res) => {
  const rfq = getRFQById(req.params.id);
  res.json(rfq);
});

module.exports = router;