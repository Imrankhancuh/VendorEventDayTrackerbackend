// const router = require("express").Router();

// router.post("/send", (req, res) => {
//   res.json({ otp: "1234" }); // mocked
// });

// router.post("/verify", (req, res) => {
//   if (req.body.otp === "1234") {
//     res.json({ success: true });
//   } else {
//     res.status(400).json({ error: "Invalid OTP" });
//   }
// });

// module.exports = router;
// const twilio = require("twilio");

// const client = twilio(
//   process.env.TWILIO_SID,
//   process.env.TWILIO_AUTH
// );

// let otpStore = {};

// exports.sendOtp = async (req, res) => {
//   const { mobile } = req.body;
//   const otp = Math.floor(100000 + Math.random() * 900000);

//   otpStore[mobile] = otp;

//   await client.messages.create({
//     body: `Your OTP is ${otp}`,
//     from: process.env.TWILIO_PHONE,
//     to: `+91${mobile}`
//   });

//   res.json({ success: true });
// };

// exports.verifyOtp = (req, res) => {
//   const { mobile, otp } = req.body;

//   if (otpStore[mobile] == otp) {
//     delete otpStore[mobile];
//     return res.json({ success: true });
//   }

//   res.status(400).json({ success: false });
// };
// const express = require("express");
// const router = express.Router();

// const {
//   sendOtp,
//   verifyOtp,
// } = require("../controllers/otpController");

// router.post("/", sendOtp);
// router.post("/verify", verifyOtp);

// router.get("/", (req, res) => {
//   res.send("OTP API working");
// });

// module.exports = router;

// const express = require("express");
// const router = express.Router();

// const { sendOtp, verifyOtp } = require("../controllers/otpController");

// router.post("/", sendOtp);
// router.post("/verify", verifyOtp);

// module.exports = router;
const express = require("express");
const router = express.Router();
const { sendOtp, verifyOtp } = require("../controllers/otpController");

router.post("/", sendOtp);        // Send Start OTP
router.post("/verify", verifyOtp); // Verify Start OTP

module.exports = router;







