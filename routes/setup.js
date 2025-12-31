const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Setup = require("../models/Setup");

// =======================
// ENSURE FOLDER
// =======================
const uploadDir = path.join("uploads", "submitsetup");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// =======================
// MULTER CONFIG
// =======================
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique =
      Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// =======================
// SAVE SETUP (NO TERMINAL LOGS)
// =======================
router.post(
  "/",
  upload.fields([
    { name: "prePhotos", maxCount: 10 },
    { name: "postPhotos", maxCount: 10 },
  ]),
  async (req, res) => {
    try {
      const baseUrl = `${req.protocol}://${req.get("host")}`;

      // PRE SETUP PHOTOS
      const preSetupPhotos =
        req.files?.prePhotos?.map((file) => ({
          filename: file.filename,
          path: `uploads/submitsetup/${file.filename}`,
          url: `${baseUrl}/uploads/submitsetup/${file.filename}`,
          mimetype: file.mimetype,
          size: file.size,
        })) || [];

      // POST SETUP PHOTOS
      const postSetupPhotos =
        req.files?.postPhotos?.map((file) => ({
          filename: file.filename,
          path: `uploads/submitsetup/${file.filename}`,
          url: `${baseUrl}/uploads/submitsetup/${file.filename}`,
          mimetype: file.mimetype,
          size: file.size,
        })) || [];

      // SAVE TO MONGODB
      const setup = new Setup({
        preSetupPhotos,
        postSetupPhotos,
        preNotes: req.body.preNotes || "",
        postNotes: req.body.postNotes || "",
      });

      const saved = await setup.save();

      res.json({
        success: true,
        message: "Setup saved successfully",
        data: saved,
      });
    } catch (err) {
      res.status(500).json({ error: "Server error" });
    }
  }
);

module.exports = router;
