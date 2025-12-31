const Vendor = require("../models/Vendor");

exports.saveVendor = async (req, res) => {
  try {
    console.log("📥 Request Body:", req.body); // 🔥 DEBUG LINE

    const { name, mobile } = req.body;

    if (!name || !mobile) {
      return res.status(400).json({
        success: false,
        message: "Name and mobile required"
      });
    }

    // 🔹 Save or update vendor
    const vendor = await Vendor.findOneAndUpdate(
      { mobile },
      { name, mobile },
      { upsert: true, new: true }
    );

    console.log("✅ Vendor Saved:", vendor); // 🔥 DEBUG LINE

    res.json({
      success: true,
      vendor
    });

  } catch (err) {
    console.error("❌ Save Error:", err);
    res.status(500).json({ success: false });
  }
};
