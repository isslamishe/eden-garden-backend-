const mongoose = require("mongoose");

const CropSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  variety: String,
  category: String,
  planted_date: { type: Date, required: true },
  expected_harvest_date: Date,
  actual_harvest_date: Date,
  status: {
    type: String,
    enum: ["planted", "growing", "harvesting", "harvested", "dormant", "diseased"],
    default: "planted"
  },
  image_url: String,
  notes: String,
  area: { type: mongoose.Schema.Types.Decimal128 },
  location: String
}, { timestamps: true });

module.exports = mongoose.model("Crop", CropSchema);
