const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Vendor"
  },
  checkin: {
    location: {
      lat: Number,
      lng: Number
    },
    timestamp: Date,
    photo: {
      path: String,
      url: String
    }
  }
});

module.exports = mongoose.model("Event", eventSchema);
