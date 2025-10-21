const mongoose = require("mongoose");

const CartItemSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  product_name: { type: String, required: true },
  product_image_url: String,
  price: { type: mongoose.Schema.Types.Decimal128, required: true },
  quantity: { type: Number, default: 1 },
  unit: { type: String, required: true },
  added_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("CartItem", CartItemSchema);
