const mongoose = require("mongoose");

const ProductTagSchema = new mongoose.Schema({
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  tag_name: { type: String, required: true }
}, { timestamps: true });

ProductTagSchema.index({ product_id: 1, tag_name: 1 }, { unique: true });

module.exports = mongoose.model("ProductTag", ProductTagSchema);
