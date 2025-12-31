// const router = require("express").Router();

// router.post("/login", (req, res) => {
//   res.json({ success: true });
// });

// module.exports = router;

// const router = require("express").Router();
// const Vendor = require("../models/Vendor");

// router.post("/login", async (req, res) => {
//   const { name, mobile } = req.body;

//   let vendor = await Vendor.findOne({ mobile });
//   if (!vendor) vendor = await Vendor.create({ name, mobile });

//   res.json({ success: true, vendorId: vendor._id });
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const Vendor = require("../models/Vendor");
const Event = require("../models/Event");

router.post("/login", async (req, res) => {
  try {
    const { name, mobile } = req.body;

    if (!name || !mobile) {
      return res.status(400).json({ message: "Name & mobile required" });
    }

    // ✅ ALWAYS CREATE NEW VENDOR (even same name & mobile)
    const vendor = await Vendor.create({
      name,
      mobile
    });

    // ✅ CREATE NEW EVENT FOR EVERY LOGIN
    const event = await Event.create({
      vendorId: vendor._id,
      loginTime: new Date()
    });

    res.json({
      success: true,
      vendorId: vendor._id,
      eventId: event._id
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
