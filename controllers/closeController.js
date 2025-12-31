const otpStore = {}; // Use separate store or reuse same store if shared

// Send OTP for closing event
exports.sendCloseOtp = (req, res) => {
  const { mobile } = req.body;

  if (!mobile) return res.status(400).json({ error: "Mobile number required" });

  // Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 5 * 60 * 1000; // 5 min

  // Save OTP
  otpStore[mobile] = { otp, expiresAt };

  // 🔥 Print OTP in terminal
  console.log("=================================");
  console.log("📱 Mobile Number (Close Event):", mobile);
  console.log("🔐 OTP GENERATED:", otp);
  console.log("⏰ Expires At:", new Date(expiresAt).toLocaleTimeString());
  console.log("=================================");

  return res.json({
    success: true,
    message: "Mock OTP generated for Event Close. Check backend terminal",
    mobile,
  });
};

// Verify OTP to close event
exports.verifyCloseOtp = (req, res) => {
  const { mobile, otp } = req.body;

  if (!mobile || !otp)
    return res.status(400).json({ error: "Mobile and OTP required" });

  const record = otpStore[mobile];
  if (!record) return res.status(400).json({ error: "OTP not found. Request OTP first." });

  if (Date.now() > record.expiresAt) {
    delete otpStore[mobile];
    return res.status(400).json({ error: "OTP expired" });
  }

  if (record.otp !== otp) return res.status(400).json({ error: "Invalid OTP" });

  // ✅ OTP correct → delete from store
  delete otpStore[mobile];

  return res.json({
    success: true,
    message: "Event Closed Successfully ✅",
  });
};
