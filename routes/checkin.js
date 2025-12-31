const router = require("express").Router();
const Event = require("../models/Event");
const Vendor = require("../models/Vendor");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ============================
// ENSURE UPLOAD FOLDER EXISTS
// ============================
const uploadDir = "uploads/checkins";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// ============================
// MULTER STORAGE
// ============================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files allowed"));
    }
    cb(null, true);
  },
});

// ============================
// CHECK-IN API
// ============================
router.post("/", upload.single("photo"), async (req, res) => {
  try {
    const { vendor, lat, lng, timestamp } = req.body;

    if (!vendor || !lat || !lng || !req.file) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // 🔍 FIND VENDOR
    const vendorDoc = await Vendor.findOne({ name: vendor });
    if (!vendorDoc) {
      return res.status(400).json({ error: "Vendor not found" });
    }

    // 📸 IMAGE PATH + URL
    const imagePath = `${uploadDir}/${req.file.filename}`;
    const imageUrl = `${req.protocol}://${req.get("host")}/${imagePath}`;

    // ⏱️ REAL-TIME TIMESTAMP LOGIC (convert to local time)
    let checkinTime = timestamp ? new Date(timestamp) : new Date();

    // If you want the exact local time in India (+05:30) or any other timezone
    // you can adjust manually:
    // const localOffset = 5.5 * 60; // India +5:30
    // checkinTime = new Date(checkinTime.getTime() + localOffset * 60 * 1000);

    // 📝 CREATE EVENT
    const event = new Event({
      vendor: vendorDoc._id,
      checkin: {
        location: {
          lat: Number(lat),
          lng: Number(lng),
        },
        timestamp: checkinTime, // ✅ Correct local time
        photo: {
          path: imagePath,
          url: imageUrl,
        },
      },
    });

    await event.save();

    res.json({
      success: true,
      message: "Check-in saved successfully",
      checkinTime, // returning saved timestamp
      imageUrl,
    });
  } catch (err) {
    console.error("Check-in error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
