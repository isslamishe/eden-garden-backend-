const mongoose = require("mongoose");

const ScanResultSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  image_url: { type: String, required: true },
  scan_type: { 
    type: String, 
    enum: ["plant", "animal", "soil", "disease", "pest"], 
    required: true 
  },
  identified_object: { type: String, required: true },
  variety: String,
  confidence: { type: mongoose.Schema.Types.Decimal128, required: true }, // 0.0000 → 1.0000
  diagnosis: String,
  description: String,
  scanned_at: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("ScanResult", ScanResultSchema);
