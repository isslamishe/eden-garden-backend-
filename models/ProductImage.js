const mongoose = require("mongoose");

const ProductImageSchema = new mongoose.Schema({
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  image_url: { type: String, required: true },
  display_order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("ProductImage", ProductImageSchema);
