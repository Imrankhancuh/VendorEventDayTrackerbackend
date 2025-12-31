// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");

// connectDB(); // 🔥 CONNECT ONCE – USED EVERYWHERE

// const app = express();
// global.otpHistory = global.otpHistory || [];

// // Routes
// const auth = require("./routes/auth");
// const checkin = require("./routes/checkin");
// const otpRoutes = require("./routes/otp");
// const setup = require("./routes/setup");
// const close = require("./routes/close");

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use("/uploads", express.static("uploads"));

// // API Routes
// app.use("/api/auth", auth);
// app.use("/api/checkin", checkin);
// app.use("/api/otp", otpRoutes);
// app.use("/api/setup", setup);
// app.use("/api/close", close);

// // Root route: Show OTP history
// app.get("/", (req, res) => {
//   const history = Array.isArray(global.otpHistory) ? global.otpHistory : [];
//   res.json({
//     message: "Backend API running successfully 🚀",
//     otpHistory:
//       history.length > 0
//         ? history.map((o, i) => ({
//             "#": i + 1,
//             type: o.type,
//             mobile: `📱 ${o.mobile}`,
//             otp: `🔐 ${o.otp}`,
//             expiresAt: `⏰ ${o.expiresAt}`,
//             createdAt: `🕒 ${o.createdAt}`,
//           }))
//         : "No OTP generated yet",
//   });
// });

// // Health check
// app.get("/health", (req, res) => res.json({ status: "OK", time: new Date().toISOString() }));

// // 404 handler
// app.use((req, res) => res.status(404).json({ error: `Endpoint '${req.method} ${req.originalUrl}' not found` }));

// // Error handler
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({ error: err.message });
// });

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");
const Vendor = require("./models/Vendor");

// 🔥 CONNECT DB FIRST
connectDB();

// ✅ INITIALIZE APP
const app = express();

// GLOBAL STORE
global.otpHistory = global.otpHistory || [];

// ==================
// MIDDLEWARES
// ==================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ STATIC FILES (your requested line)
app.use("/uploads", express.static("uploads"));

// ==================
// ROUTES
// ==================
const auth = require("./routes/auth");
const checkin = require("./routes/checkin");
const otpRoutes = require("./routes/otp");
const setup = require("./routes/setup");
const close = require("./routes/close");

app.use("/api/auth", auth);
app.use("/api/checkin", checkin); // existing
app.use("/api/otp", otpRoutes);
app.use("/api/setup", setup);
app.use("/api/close", close);

// ✅ your requested line (added without removing anything)
app.use("/api/checkin", require("./routes/checkin"));
app.use("/api/setup", require("./routes/setup"));

// ==================
// SAVE VENDOR
// ==================
app.post("/api/vendor/save", async (req, res) => {
  try {
    const { name, mobile } = req.body;

    if (!name || !mobile) {
      return res.status(400).json({
        success: false,
        message: "Name and mobile are required",
      });
    }

    const vendor = await Vendor.findOneAndUpdate(
      { mobile },
      { name, mobile },
      { upsert: true, new: true }
    );

    res.json({
      success: true,
      message: "Vendor saved successfully",
      vendor,
    });
  } catch (error) {
    console.error("❌ Error saving vendor:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while saving vendor",
    });
  }
});

// ==================
// ROOT ROUTE
// ==================
app.get("/", (req, res) => {
  const history = Array.isArray(global.otpHistory) ? global.otpHistory : [];
  res.json({
    message: "Backend API running successfully 🚀",
    otpHistory:
      history.length > 0
        ? history.map((o, i) => ({
            "#": i + 1,
            type: o.type,
            mobile: `📱 ${o.mobile}`,
            otp: `🔐 ${o.otp}`,
            expiresAt: `⏰ ${o.expiresAt}`,
            createdAt: `🕒 ${o.createdAt}`,
          }))
        : "No OTP generated yet",
  });
});

// ==================
// HEALTH CHECK
// ==================
app.get("/health", (req, res) =>
  res.json({ status: "OK", time: new Date().toISOString() })
);

// ==================
// 404 HANDLER
// ==================
app.use((req, res) =>
  res.status(404).json({
    error: `Endpoint '${req.method} ${req.originalUrl}' not found`,
  })
);

// ==================
// ERROR HANDLER
// ==================
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});

// ==================
// START SERVER
// ==================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
