// const router = require("express").Router();
// const { sendCloseOtp, verifyCloseOtp } = require("../controllers/closeController");

// // Generate OTP for Event Close
// router.post("/send", sendCloseOtp);

// // Verify OTP to close event
// router.post("/verify", verifyCloseOtp);
// router.post("/", sendCloseOtp);

// module.exports = router;

// const express = require("express");
// const router = express.Router();

// const { sendCloseOtp } = require("../controllers/otpController");

// router.post("/", sendCloseOtp);

// module.exports = router;
const express = require("express");
const router = express.Router();
const { sendCloseOtp, verifyOtp } = require("../controllers/otpController");

router.post("/", sendCloseOtp);      // Send Close OTP
router.post("/verify", verifyOtp);   // Verify Close OTP

module.exports = router;



