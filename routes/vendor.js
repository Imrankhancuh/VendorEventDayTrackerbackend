const express = require("express");
const router = express.Router();
const { saveVendor } = require("../controllers/vendorController");

router.post("/save", saveVendor);

module.exports = router;

