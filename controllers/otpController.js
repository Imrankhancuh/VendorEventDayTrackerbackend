// // Global in-memory OTP store
// const otpStore = {}; 
// global.otpHistory = global.otpHistory || [];

// // Helper: Save OTP to history
// function saveOtpToHistory({ mobile, otp, type, expiresAt }) {
//   global.otpHistory.push({
//     mobile,
//     otp,
//     type,
//     expiresAt: new Date(expiresAt).toLocaleTimeString(),
//     createdAt: new Date().toLocaleTimeString(),
//   });
// }

// /* ====== SEND START OTP ====== */
// exports.sendOtp = (req, res) => {
//   const { mobile } = req.body;
//   if (!mobile) return res.status(400).json({ error: "Mobile number required" });

//   const otp = Math.floor(100000 + Math.random() * 900000).toString();
//   const expiresAt = Date.now() + 5 * 60 * 1000;

//   otpStore[mobile] = { otp, expiresAt, type: "START_OTP" };
//   saveOtpToHistory({ mobile, otp, type: "START_OTP", expiresAt });

//   console.log("🟢 START OTP");
//   console.log("📱", mobile);
//   console.log("🔐", otp);
//   console.log("⏰", new Date(expiresAt).toLocaleTimeString());

//   return res.json({ success: true, message: "Start OTP generated", mobile });
// };

// /* ====== SEND CLOSE OTP ====== */
// exports.sendCloseOtp = (req, res) => {
//   const { mobile } = req.body;
//   if (!mobile) return res.status(400).json({ error: "Mobile number required" });

//   const otp = Math.floor(100000 + Math.random() * 900000).toString();
//   const expiresAt = Date.now() + 5 * 60 * 1000;

//   otpStore[mobile] = { otp, expiresAt, type: "CLOSE_OTP" };
//   saveOtpToHistory({ mobile, otp, type: "CLOSE_OTP", expiresAt });

//   console.log("🔴 CLOSE OTP");
//   console.log("📱", mobile);
//   console.log("🔐", otp);
//   console.log("⏰", new Date(expiresAt).toLocaleTimeString());

//   return res.json({ success: true, message: "Close OTP generated", mobile });
// };

// /* ====== VERIFY OTP ====== */
// exports.verifyOtp = (req, res) => {
//   const { mobile, otp } = req.body;
//   if (!mobile || !otp) return res.status(400).json({ error: "Mobile and OTP required" });

//   const record = otpStore[mobile];
//   if (!record) return res.status(400).json({ error: "OTP not found. Request OTP first." });

//   if (Date.now() > record.expiresAt) {
//     delete otpStore[mobile];
//     return res.status(400).json({ error: "OTP expired" });
//   }

//   if (record.otp !== otp) return res.status(400).json({ error: "Invalid OTP" });

//   delete otpStore[mobile];
//   return res.json({ success: true, message: `${record.type} verified successfully ✅` });
// };

const Event = require("../models/Event");

// Global in-memory OTP store
const otpStore = {}; 
global.otpHistory = global.otpHistory || [];

// Helper: Save OTP to history
function saveOtpToHistory({ mobile, otp, type, expiresAt }) {
  global.otpHistory.push({
    mobile,
    otp,
    type,
    expiresAt: new Date(expiresAt).toLocaleTimeString(),
    createdAt: new Date().toLocaleTimeString(),
  });
}

/* ====== SEND START OTP ====== */
exports.sendOtp = (req, res) => {
  const { mobile } = req.body;
  if (!mobile) return res.status(400).json({ error: "Mobile number required" });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 5 * 60 * 1000;

  otpStore[mobile] = { otp, expiresAt, type: "START_OTP" };
  saveOtpToHistory({ mobile, otp, type: "START_OTP", expiresAt });

  console.log("🟢 START OTP");
  console.log("📱", mobile);
  console.log("🔐", otp);
  console.log("⏰", new Date(expiresAt).toLocaleTimeString());

  return res.json({ success: true, message: "Start OTP generated", mobile });
};

/* ====== SEND CLOSE OTP ====== */
exports.sendCloseOtp = (req, res) => {
  const { mobile } = req.body;
  if (!mobile) return res.status(400).json({ error: "Mobile number required" });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 5 * 60 * 1000;

  otpStore[mobile] = { otp, expiresAt, type: "CLOSE_OTP" };
  saveOtpToHistory({ mobile, otp, type: "CLOSE_OTP", expiresAt });

  console.log("🔴 CLOSE OTP");
  console.log("📱", mobile);
  console.log("🔐", otp);
  console.log("⏰", new Date(expiresAt).toLocaleTimeString());

  return res.json({ success: true, message: "Close OTP generated", mobile });
};

/* ====== VERIFY OTP ====== */
exports.verifyOtp = async (req, res) => {
  const { mobile, otp, eventId } = req.body; // 👈 eventId OPTIONAL
  if (!mobile || !otp)
    return res.status(400).json({ error: "Mobile and OTP required" });

  const record = otpStore[mobile];
  if (!record)
    return res.status(400).json({ error: "OTP not found. Request OTP first." });

  if (Date.now() > record.expiresAt) {
    delete otpStore[mobile];
    return res.status(400).json({ error: "OTP expired" });
  }

  if (record.otp !== otp)
    return res.status(400).json({ error: "Invalid OTP" });

  /* ===== OPTIONAL EVENT LOGIC (NON-BREAKING) ===== */
  if (eventId && record.type === "START_OTP") {
    await Event.findByIdAndUpdate(eventId, {
      startOtpVerified: true
    });
  }

  if (eventId && record.type === "CLOSE_OTP") {
    await Event.findByIdAndUpdate(eventId, {
      closeOtpVerified: true
    });
  }
  /* ============================================== */

  delete otpStore[mobile];
  return res.json({
    success: true,
    message: `${record.type} verified successfully ✅`
  });
};
