const mongoose = require("mongoose");

const imageSchema = new mongoose.Schema({
  filename: String,
  path: String,
  url: String,
  mimetype: String,
  size: Number,
});

const setupSchema = new mongoose.Schema(
  {
    preSetupPhotos: {
      type: [imageSchema],
      default: [],
    },

    postSetupPhotos: {
      type: [imageSchema],
      default: [],
    },

    preNotes: {
      type: String,
      default: "",
    },

    postNotes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Setup", setupSchema);
