const mongoose = require("mongoose");

const VendorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    otp: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vendor", VendorSchema);
